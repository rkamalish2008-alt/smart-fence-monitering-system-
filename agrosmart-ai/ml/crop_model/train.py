"""
AgroSmart AI - Crop Recommendation Model Training & Evaluation Pipeline
Trains and compares Random Forest and XGBoost classifiers on the Kaggle Crop Recommendation Dataset.
Evaluates Accuracy, Precision, Recall, F1-Score, and generates confusion matrix & comparison metrics.
"""

import os
import json
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import (
    accuracy_score,
    precision_recall_fscore_support,
    classification_report,
    confusion_matrix
)
import xgboost as xgb

def train_and_evaluate():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.abspath(os.path.join(script_dir, "..", ".."))
    dataset_path = os.path.join(project_root, "ml", "datasets", "crop_recommendation.csv")
    models_dir = os.path.join(project_root, "ml", "saved_models")
    os.makedirs(models_dir, exist_ok=True)

    print(f"Loading dataset from: {dataset_path}")
    df = pd.read_csv(dataset_path)

    # Features and labels
    feature_cols = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
    X = df[feature_cols]
    y_raw = df['label']

    # Encode crop labels
    label_encoder = LabelEncoder()
    y = label_encoder.fit_transform(y_raw)
    class_names = list(label_encoder.classes_)

    print(f"Total samples: {len(df)} across {len(class_names)} crops.")

    # Stratified Train-Test Split (80/20)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )

    # 1. Random Forest Classifier
    print("\n--- Training Random Forest Classifier ---")
    rf = RandomForestClassifier(
        n_estimators=100,
        max_depth=16,
        min_samples_split=2,
        random_state=42,
        n_jobs=-1
    )
    rf.fit(X_train, y_train)
    rf_pred = rf.predict(X_test)

    rf_acc = accuracy_score(y_test, rf_pred)
    rf_prec, rf_rec, rf_f1, _ = precision_recall_fscore_support(y_test, rf_pred, average='weighted', zero_division=0)
    rf_macro_p, rf_macro_r, rf_macro_f1, _ = precision_recall_fscore_support(y_test, rf_pred, average='macro', zero_division=0)
    rf_cm = confusion_matrix(y_test, rf_pred).tolist()

    print(f"Random Forest - Accuracy: {rf_acc * 100:.2f}%")
    print(f"Random Forest - Weighted F1: {rf_f1:.4f}")

    # 2. XGBoost Classifier
    print("\n--- Training XGBoost Classifier ---")
    xgb_model = xgb.XGBClassifier(
        n_estimators=100,
        max_depth=6,
        learning_rate=0.1,
        subsample=0.8,
        colsample_bytree=0.8,
        eval_metric='mlogloss',
        random_state=42,
        n_jobs=-1
    )
    xgb_model.fit(X_train, y_train)
    xgb_pred = xgb_model.predict(X_test)

    xgb_acc = accuracy_score(y_test, xgb_pred)
    xgb_prec, xgb_rec, xgb_f1, _ = precision_recall_fscore_support(y_test, xgb_pred, average='weighted', zero_division=0)
    xgb_macro_p, xgb_macro_r, xgb_macro_f1, _ = precision_recall_fscore_support(y_test, xgb_pred, average='macro', zero_division=0)
    xgb_cm = confusion_matrix(y_test, xgb_pred).tolist()

    print(f"XGBoost - Accuracy: {xgb_acc * 100:.2f}%")
    print(f"XGBoost - Weighted F1: {xgb_f1:.4f}")

    # Feature Importance for both
    rf_feature_importance = dict(zip(feature_cols, [float(x) for x in rf.feature_importances_]))
    xgb_feature_importance = dict(zip(feature_cols, [float(x) for x in xgb_model.feature_importances_]))

    # Model Comparison Object
    comparison = {
        "dataset": {
            "source": "Kaggle Crop Recommendation Dataset",
            "samples": len(df),
            "features": feature_cols,
            "classes_count": len(class_names),
            "classes": class_names,
            "train_size": len(X_train),
            "test_size": len(X_test)
        },
        "models": {
            "random_forest": {
                "algorithm": "Random Forest (100 estimators, max_depth=16)",
                "accuracy": float(rf_acc),
                "weighted_precision": float(rf_prec),
                "weighted_recall": float(rf_rec),
                "weighted_f1": float(rf_f1),
                "macro_precision": float(rf_macro_p),
                "macro_recall": float(rf_macro_r),
                "macro_f1": float(rf_macro_f1),
                "feature_importance": rf_feature_importance,
                "confusion_matrix_sample": rf_cm[:5]
            },
            "xgboost": {
                "algorithm": "XGBoost (100 estimators, lr=0.1, max_depth=6)",
                "accuracy": float(xgb_acc),
                "weighted_precision": float(xgb_prec),
                "weighted_recall": float(xgb_rec),
                "weighted_f1": float(xgb_f1),
                "macro_precision": float(xgb_macro_p),
                "macro_recall": float(xgb_macro_r),
                "macro_f1": float(xgb_macro_f1),
                "feature_importance": xgb_feature_importance,
                "confusion_matrix_sample": xgb_cm[:5]
            }
        },
        "selected_production_model": "random_forest" if rf_acc >= xgb_acc else "xgboost",
        "model_version": "v1.2.0",
        "created_at": "2026-11-04"
    }

    # Save artifacts
    joblib.dump(rf, os.path.join(models_dir, "crop_rf_model.joblib"))
    joblib.dump(xgb_model, os.path.join(models_dir, "crop_xgb_model.joblib"))
    joblib.dump(label_encoder, os.path.join(models_dir, "label_encoder.joblib"))

    with open(os.path.join(models_dir, "model_comparison.json"), "w", encoding="utf-8") as f:
        json.dump(comparison, f, indent=2)

    with open(os.path.join(models_dir, "classes.json"), "w", encoding="utf-8") as f:
        json.dump({"classes": class_names, "features": feature_cols}, f, indent=2)

    print("\nTraining completed successfully! Saved models and evaluation reports to:", models_dir)
    print(f"Top Model: {comparison['selected_production_model'].upper()} (Accuracy: {max(rf_acc, xgb_acc) * 100:.2f}%)")

if __name__ == "__main__":
    train_and_evaluate()
