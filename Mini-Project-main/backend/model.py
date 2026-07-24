import pandas as pd
from sklearn.linear_model import LogisticRegression
import pickle

# Sample dataset (0 = GI, 1 = Cardiac)
data = [
    [1,1,1,0,0,0,1,0,1],
    [1,1,1,1,0,0,1,1,1],
    [0,0,0,1,1,1,0,1,0],
    [0,0,0,1,1,1,0,0,0],
    [1,1,0,0,0,0,1,0,1],
    [0,0,0,1,1,0,0,1,0],
    [1,0,1,0,0,0,1,0,1],
    [0,0,0,1,1,1,0,0,0]
]

columns = [
    "chest_pain","breath","sweating",
    "nausea","reflux","bloating",
    "smoking","alcohol","label"
]

df = pd.DataFrame(data, columns=columns)

X = df.drop("label", axis=1)
y = df["label"]

model = LogisticRegression()
model.fit(X, y)

# Save model
pickle.dump(model, open("model.pkl", "wb"))

print("✅ Model trained and saved!")