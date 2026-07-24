from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

model = pickle.load(open("model.pkl", "rb"))

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    features = [[
        data["age"],
        data["chest_pain"],
        data["breath"],
        data["sweating"],
        data["nausea"],
        data["reflux"],
        data["bloating"],
        data["smoking"],
        data["alcohol"],
        data["diabetes"],
        data["hypertension"]
    ]]

    prediction = model.predict_proba(features)[0]

    return jsonify({
        "gi_probability": round(prediction[0] * 100, 2),
        "cardiac_probability": round(prediction[1] * 100, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)