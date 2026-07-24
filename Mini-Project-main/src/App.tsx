<<<<<<< HEAD
import { useState } from 'react';
import HomePage from './components/HomePage';
import PatientRegistration from './components/PatientRegistration';
import InputForm from './components/InputForm';
import ResultsPage from './components/ResultsPage';
import { SymptomInputs, PredictionResult, predictRisk } from './utils/mlModel';
import { PatientInfo } from './types/patient';
import { saveAssessmentResult } from './utils/supabaseClient';
=======
import { useState } from "react";
import HomePage from "./components/HomePage";
import PatientRegistration from "./components/PatientRegistration";
import InputForm from "./components/InputForm";
import ResultsPage from "./components/ResultsPage";
import { PatientInfo } from "./types/patient";
>>>>>>> 4544ae60a1fc904ab39e65d9f68ff9b0a0f7da40

type PageState = "home" | "registration" | "input" | "results";

function App() {
  const [currentPage, setCurrentPage] = useState<PageState>("home");
  const [patientInfo, setPatientInfo] = useState<PatientInfo | null>(null);
  const [predictionResult, setPredictionResult] = useState<any>(null);

  const handleStart = () => {
    setCurrentPage("registration");
  };

  const handlePatientSubmit = (patient: PatientInfo) => {
    setPatientInfo(patient);
    setCurrentPage("input");
  };

<<<<<<< HEAD
  const handleSubmit = async (inputs: SymptomInputs) => {
    try {
      const result = predictRisk(inputs);
      setPredictionResult(result);
      setCurrentPage('results');
      
      // Attempt to save to Supabase. This won't hold up the UI since state is updated.
      if (patientInfo) {
        await saveAssessmentResult(patientInfo, result, inputs);
      }
    } catch (err) {
      console.error('An error occurred while compiling risk or saving data:', err);
    }
=======
  // 🔥 THIS IS THE FIX (IMPORTANT)
  const handleSubmit = (result: any) => {
    console.log("API RESULT:", result);
    setPredictionResult(result);
    setCurrentPage("results");
>>>>>>> 4544ae60a1fc904ab39e65d9f68ff9b0a0f7da40
  };

  const handleReset = () => {
    setPredictionResult(null);
    setPatientInfo(null);
    setCurrentPage("home");
  };

  const handleBack = () => {
    setCurrentPage("home");
  };

  return (
    <>
      {currentPage === "home" && <HomePage onStart={handleStart} />}

      {currentPage === "registration" && (
        <PatientRegistration onSubmit={handlePatientSubmit} onBack={handleBack} />
      )}

      {currentPage === "input" && patientInfo && (
        <InputForm
          onSubmit={handleSubmit}   // ✅ now receives API response
          onBack={handleBack}
          patientInfo={patientInfo}
        />
      )}

      {currentPage === "results" && predictionResult && patientInfo && (
        <ResultsPage
          result={predictionResult}
          onReset={handleReset}
          patientInfo={patientInfo}
        />
      )}
    </>
  );
}

export default App;