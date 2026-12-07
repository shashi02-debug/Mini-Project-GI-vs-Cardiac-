# Mini-Project GI-vs-Cardiac
Gastrointestinal (GI) vs Cardiac Symptom Differentiation Using Machine Learning

A Clinical Decision Support System that uses Machine Learning to help distinguish between Gastrointestinal (GI) and Cardiac causes of overlapping symptoms such as chest pain, nausea, and shortness of breath. The system takes in patient symptoms, lifestyle habits, and risk factors, then returns a risk breakdown with confidence scores to assists in early triage.

⚠️ Disclaimer: This project is for academic/educational purposes only. It is not a certified medical diagnostic tool and should not be used as a substitute for professional medical advice.

📖 Overview

Gastrointestinal and cardiac conditions often present with similar symptoms (chest pain, nausea, discomfort), which makes early diagnosis challenging — especially in emergency settings where quick decisions matter. This project builds a web-based tool that uses supervised learning models to classify symptoms as more likely GI-related or Cardiac-related, along with an associated probability/confidence score.

Key Features
🩺 Symptom, lifestyle, and clinical risk-factor based input form
🤖 ML-based prediction (Random Forest / Logistic Regression / Gradient Boosting)
📊 Interactive circular risk visualization (Cardiac vs GI %)
📄 Downloadable/printable patient report (PDF via browser print)
⚡ Real-time predictions (sub-second response time)
🖥️ Clean, responsive UI built with React + Tailwind CSS

🏗️ System Architecture

User Inputs (Age, Chest Pain, Nausea, Shortness of Breath,
             Diabetes, Smoking, etc.)
        │
        ▼
┌─────────────────────┐
│   React Frontend     │  → Collects symptoms & risk factors
│   (Client Layer)     │  → Converts inputs to numeric format
└─────────┬────────────┘
          │ HTTP POST /predict
          ▼
┌─────────────────────┐
│   Flask Backend      │  → Loads trained model (model.pkl)
│  (Application Layer) │  → Preprocesses input data
└─────────┬────────────┘
          ▼
┌─────────────────────┐
│  ML Model (.pkl)     │  → Random Forest / Logistic Regression
│   (Model Layer)      │  → Outputs risk probabilities
└─────────┬────────────┘
          ▼
   Prediction Output
   • Cardiac Risk %
   • GI Risk %
   • Confidence Score

🛠️ Tech Stack

Layer	Technology
Frontend	React (with TypeScript), Tailwind CSS, Lucide Icons
Backend	Python, Flask, Flask-CORS
Machine Learning	Scikit-learn (Random Forest, Logistic Regression, Gradient Boosting)
Data Processing	Pandas, NumPy
Model Persistence	Pickle
Dev Tools	VS Code

📁 Project Structure

├── backend/
│   ├── app.py             # Flask API routes (/predict endpoint)
│   ├── model.py            # Loads/serves the trained ML model
│   ├── train_model.py      # Trains model from dataset.csv and saves model.pkl
│   ├── data_processing.py  # Feature encoding & risk categorization
│   ├── dataset.csv         # Training data
│   └── model.pkl           # Serialized trained model
│
├── frontend/
│   ├── src/
│   │   ├── HomePage.tsx
│   │   ├── PatientRegistration.tsx
│   │   ├── InputForm.tsx
│   │   ├── ResultsPage.tsx
│   │   └── CircularChart.tsx
│   └── ...
│
└── README.md

⚙️ How It Works

1. Input Collection – User enters patient details, symptoms (chest pain, breathlessness, sweating, nausea, reflux, bloating), and lifestyle/clinical factors (smoking, alcohol, diabetes, hypertension) through the UI.
2. Feature Encoding – Inputs are converted into a numerical feature vector suitable for the ML model.
3. Prediction – The encoded vector is passed to the trained model (model.predict_proba).
4. Probability Calculation – The model outputs probability scores for GI risk and Cardiac risk.
5. Response Generation – Results are returned as JSON and rendered on the frontend as a color-coded circular chart (🔴 Cardiac, 🟢 GI), along with a risk category (Low / Moderate / High) and suggested next steps.

🚀 Getting Started

Prerequisites
    -> Python 3.8+
    -> Node.js & npm
    -> pip

Backend Setup

git bash:
cd backend
pip install flask flask-cors pandas scikit-learn numpy

# Train the model (optional if model.pkl already exists)
python train_model.py

# Run the API server
python app.py

The API will be available at http://127.0.0.1:5000.

Frontend Setup
-> cd frontend
-> npm install
-> npm run dev

API Example

Endpoint: POST /predict

json
{
  "age": 45,
  "chest_pain": 1,
  "breath": 1,
  "sweating": 0,
  "nausea": 1,
  "reflux": 0,
  "bloating": 1,
  "smoking": 1,
  "alcohol": 1,
  "diabetes": 1,
  "hypertension": 1
}

Response:

json
{
  "gi_probability": 33.0,
  "cardiac_probability": 67.0
}

📊 Model Performance
Metric	                        Result
Prediction Accuracy           	~92%
Response Time	               < 1 second
Input Handling	         100% (valid/invalid)
System Stability	     100% (no crashes across testing)

Testing Summary
Test Type	                      Tool Used	       Pass Rate
Unit Testing	                    Pytest	          97%
Integration Testing	      Manual / API Testing	    95%
Performance Testing       	      Manual	         100%
User Acceptance Testing	       User Feedback	      93%

🔮 Future Enhancements

-> Compare multiple ML models (Random Forest vs Gradient Boosting) for improved accuracy
-> Integrate with real-world/clinical medical datasets
-> Add user history tracking to monitor risk trends over time
-> Explainable AI (e.g., SHAP) to highlight which features drove a prediction
-> Advanced analytics dashboard with richer visualizations

📚 References

Key references include Cox's work on binary regression analysis, Breiman's Random Forests paper, Friedman's Gradient Boosting paper, and the official documentation for Scikit-learn, Flask, NumPy, Pandas, React, Vite, and Tailwind CSS.
