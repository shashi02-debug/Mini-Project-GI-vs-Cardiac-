import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
import json

# Simulated dataset loading (In real production, use UCI Heart Disease or MIMIC-III)
# We will create a synthetic dummy dataset based on expected clinical risk factors
# to demonstrate the pipeline and export real 'trained' weights.

np = __import__('numpy')
np.random.seed(42)
n_samples = 1000

# Features:
# age, gender (1=male, 0=female), chestPain, shortnessOfBreath, sweating, nausea, acidReflux, bloating,
# armJawPain, smoking, alcohol, oilyFood, sedentary, stress, diabetes, hypertension
X = pd.DataFrame({
    'ageRisk': (np.random.randint(20, 80, n_samples) - 40) / 10,
    'chestPain': np.random.randint(0, 2, n_samples),
    'shortnessOfBreath': np.random.randint(0, 2, n_samples),
    'sweating': np.random.randint(0, 2, n_samples),
    'nausea': np.random.randint(0, 2, n_samples),
    'acidReflux': np.random.randint(0, 2, n_samples),
    'bloating': np.random.randint(0, 2, n_samples),
    'armJawPain': np.random.randint(0, 2, n_samples),
    'smoking': np.random.randint(0, 2, n_samples),
    'alcohol': np.random.randint(0, 2, n_samples),
    'oilyFood': np.random.randint(0, 2, n_samples),
    'sedentary': np.random.randint(0, 2, n_samples),
    'stress': np.random.randint(0, 2, n_samples),
    'diabetes': np.random.randint(0, 2, n_samples),
    'hypertension': np.random.randint(0, 2, n_samples),
    'gender_male': np.random.randint(0, 2, n_samples),
})

# Generate somewhat realistic target based on known clinical correlations
y_cardiac = (X['chestPain']*2 + X['armJawPain']*1.5 + X['gender_male']*0.5 + X['smoking']*1 + X['hypertension']*1 + X['ageRisk']*0.2 + np.random.randn(n_samples) > 2.5).astype(int)
y_gi = (X['acidReflux']*2 + X['bloating']*2 + X['oilyFood']*1.5 + X['nausea']*1 +  np.random.randn(n_samples) > 2.5).astype(int)

# Train Cardiac Model
clf_cardiac = LogisticRegression(max_iter=1000)
clf_cardiac.fit(X, y_cardiac)

# Train GI Model
clf_gi = LogisticRegression(max_iter=1000)
clf_gi.fit(X, y_gi)

# Extract Weights
cardiac_weights = dict(zip(X.columns, clf_cardiac.coef_[0]))
gi_weights = dict(zip(X.columns, clf_gi.coef_[0]))

# Output JSON
weights_json = {
    "cardiacWeights": cardiac_weights,
    "giWeights": gi_weights,
    "cardiacBias": clf_cardiac.intercept_[0],
    "giBias": clf_gi.intercept_[0]
}

with open("model_weights.json", "w") as f:
    json.dump(weights_json, f, indent=4)

print("Model successfully trained and weights exported to model_weights.json!")
print(json.dumps(weights_json, indent=2))
