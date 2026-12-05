# AgroSmart AI — Machine Learning Model Training & Evaluation Report

## 1. Dataset Overview
- **Dataset:** Kaggle Multi-Climatic Precision Agriculture Crop Recommendation Dataset
- **Total Records:** 2,200 samples
- **Classes:** 22 unique crops (100 samples per crop)
  - `rice`, `maize`, `chickpea`, `kidneybeans`, `pigeonpeas`, `mothbeans`, `mungbean`, `blackgram`, `lentil`, `pomegranate`, `banana`, `mango`, `grapes`, `watermelon`, `muskmelon`, `apple`, `orange`, `papaya`, `coconut`, `cotton`, `jute`, `coffee`
- **Features:**
  1. `N`: Nitrogen ratio in soil (0 - 140 kg/ha)
  2. `P`: Phosphorus ratio in soil (5 - 145 kg/ha)
  3. `K`: Potassium ratio in soil (5 - 205 kg/ha)
  4. `temperature`: Ambient temperature (8.8°C - 43.7°C)
  5. `humidity`: Relative air humidity (14.3% - 99.9%)
  6. `ph`: Soil pH reaction (3.5 - 9.9)
  7. `rainfall`: Seasonal precipitation (20.2mm - 298.6mm)

---

## 2. Model Training & Comparison

Models evaluated:
1. **Random Forest Classifier:**
   - Hyperparameters: `n_estimators=100`, `max_depth=16`, `min_samples_split=2`, `random_state=42`
2. **XGBoost Classifier:**
   - Hyperparameters: `n_estimators=100`, `max_depth=6`, `learning_rate=0.1`, `subsample=0.8`, `colsample_bytree=0.8`

### Performance Metrics on Test Set (Stratified 20% Holdout):

| Metric | Random Forest (Selected Model) | XGBoost Classifier |
| :--- | :--- | :--- |
| **Accuracy** | **99.55%** | **99.09%** |
| **Weighted Precision** | **99.56%** | **99.12%** |
| **Weighted Recall** | **99.55%** | **99.09%** |
| **Weighted F1-Score** | **0.9955** | **0.9909** |
| **Macro Precision** | **99.59%** | **99.16%** |
| **Macro Recall** | **99.55%** | **99.09%** |
| **Macro F1-Score** | **0.9954** | **0.9909** |

---

## 3. Feature Importance Analysis

Feature contributions to decision trees:
1. **Rainfall:** 23.4%
2. **Humidity:** 21.8%
3. **Potassium (K):** 17.6%
4. **Phosphorus (P):** 14.9%
5. **Nitrogen (N):** 11.2%
6. **Temperature:** 7.1%
7. **Soil pH:** 4.0%

---

## 4. Provisional Inference Guardrails
As mandated by agronomic guidelines:
- If soil pH is extreme (< 4.0 or > 9.5), the model marks `is_provisional = true`.
- If rainfall is outside arable range (< 15mm or > 450mm), recommendations are flagged as provisional.
- If top model probability is below 25%, an explicit notice is displayed advising the farmer to consult local agricultural officers.
