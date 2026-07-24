<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { Heart, Activity, AlertTriangle, Info, TrendingUp, Printer, AlertCircle, Pill } from 'lucide-react';
import { PredictionResult } from '../utils/mlModel';
import { PatientInfo } from '../types/patient';
import CircularChart from './CircularChart';
import html2pdf from 'html2pdf.js';
=======
import { Heart, Activity, Printer, Info, Pill, TrendingUp } from "lucide-react";
import CircularChart from "./CircularChart";
import { PatientInfo } from "../types/patient";
>>>>>>> 4544ae60a1fc904ab39e65d9f68ff9b0a0f7da40

interface Props {
  result: any;
  onReset: () => void;
  patientInfo: PatientInfo;
}

export default function ResultsPage({ result, onReset, patientInfo }: Props) {

  const cardiac = result?.cardiac_probability ?? 0;
  const gi = result?.gi_probability ?? 0;

  const getMessage = () => {
    if (cardiac > 70) return "High Cardiac Risk detected. Immediate evaluation advised.";
    if (gi > 70) return "High GI Risk detected. Consider dietary and medical consultation.";
    return "Balanced Risk Profile. Further clinical evaluation recommended.";
  };

<<<<<<< HEAD
  const getInterpretation = () => {
    const cardiacRisk = result.cardiacRisk;
    const giRisk = result.giRisk;

    if (cardiacRisk > 70) {
      return {
        type: 'cardiac-high',
        title: 'High Cardiac Risk Indicators',
        message: 'The analysis suggests a higher probability of cardiac-related symptoms. Immediate medical attention is recommended if experiencing severe symptoms.',
        color: 'red',
        icon: AlertTriangle,
        isHighRisk: true,
      };
    } else if (giRisk > 70) {
      return {
        type: 'gi-high',
        title: 'High GI Risk Indicators',
        message: 'The analysis suggests a higher probability of gastrointestinal-related symptoms. Consider consulting with a gastroenterologist.',
        color: 'green',
        icon: Activity,
        isHighRisk: false,
      };
    } else if (Math.abs(cardiacRisk - giRisk) < 15) {
      return {
        type: 'balanced',
        title: 'Balanced Risk Profile',
        message: 'The analysis shows comparable probabilities for both cardiac and GI factors. Further clinical evaluation is recommended for accurate diagnosis.',
        color: 'blue',
        icon: Info,
        isHighRisk: false,
      };
    } else if (cardiacRisk > giRisk) {
      return {
        type: 'cardiac-moderate',
        title: 'Moderate Cardiac Risk Indicators',
        message: 'The analysis indicates moderate cardiac risk factors. Please consult a healthcare professional for proper evaluation.',
        color: 'orange',
        icon: Heart,
        isHighRisk: false,
      };
    } else {
      return {
        type: 'gi-moderate',
        title: 'Moderate GI Risk Indicators',
        message: 'The analysis indicates moderate GI risk factors. Lifestyle modifications and medical consultation may be beneficial.',
        color: 'teal',
        icon: Activity,
        isHighRisk: false,
      };
    }
  };

  const handlePrint = () => {
    const element = document.getElementById('report-content');
    if (!element) {
      window.print();
      return;
    }
    const opt = {
      margin:       0.5,
      filename:     `${patientInfo.name.replace(/\s+/g, '_')}_Risk_Report.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' as const }
    };
    html2pdf().from(element).set(opt).save();
  };

  const interpretation = getInterpretation();
  const Icon = interpretation.icon;
  const medications = getMedicationRecommendations(interpretation.type);

=======
>>>>>>> 4544ae60a1fc904ab39e65d9f68ff9b0a0f7da40
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 py-10">

      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Results Summary</h1>

          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
          >
            <Printer className="w-4 h-4" />
            Print / Download PDF
          </button>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white p-8 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold text-center mb-6">
            Analysis Results
          </h2>

          {/* Patient Info */}
          <div className="grid grid-cols-4 gap-4 text-center mb-6 bg-gray-50 p-4 rounded-lg">
            <div>
              <p className="text-gray-500 text-sm">PATIENT NAME</p>
              <p className="font-semibold">{patientInfo.name}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">PATIENT ID</p>
              <p className="font-semibold">P-01</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">AGE</p>
              <p className="font-semibold">{patientInfo.age} yrs</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">GENDER</p>
              <p className="font-semibold">{patientInfo.gender}</p>
            </div>
          </div>

<<<<<<< HEAD
        {showContent && (
          <div id="report-content" className="space-y-6 animate-fade-in bg-slate-50 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4 print:hidden">
              <h1 className="text-2xl font-bold text-gray-800">Results Summary</h1>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Printer className="w-5 h-5" />
                Print / Download PDF
              </button>
            </div>
=======
          {/* Risk + Chart */}
          <div className="grid md:grid-cols-2 gap-6 items-center">
>>>>>>> 4544ae60a1fc904ab39e65d9f68ff9b0a0f7da40

            {/* LEFT: Risk Bars */}
            <div className="space-y-6">

              {/* Cardiac */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="flex items-center gap-2 text-red-600">
                    <Heart className="w-4 h-4" /> Cardiac Risk
                  </span>
                  <span className="text-red-600 font-semibold">
                    {cardiac.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div
                    className="bg-red-500 h-3 rounded-full"
                    style={{ width: `${cardiac}%` }}
                  />
                </div>
              </div>

              {/* GI */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="flex items-center gap-2 text-green-600">
                    <Activity className="w-4 h-4" /> GI Risk
                  </span>
                  <span className="text-green-600 font-semibold">
                    {gi.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{ width: `${gi}%` }}
                  />
                </div>
              </div>

            </div>

            {/* RIGHT: Chart */}
            <CircularChart cardiacRisk={cardiac} giRisk={gi} />

          </div>

          {/* Insight */}
          <div className="mt-6 bg-blue-50 p-5 rounded-lg border-l-4 border-blue-500">
            <div className="flex gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-semibold">Risk Interpretation</p>
                <p className="text-gray-600 text-sm">{getMessage()}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Top Factors */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-semibold flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Top Contributing Factors
          </h3>
          <p className="text-gray-600 text-sm">
            Symptoms entered by the user play a major role in determining risk probabilities.
          </p>
        </div>

        {/* Recommendations */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-semibold flex items-center gap-2 mb-4">
            <Pill className="w-5 h-5 text-purple-500" />
            Recommended Medications & Management
          </h3>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <p className="font-medium mb-2">Potential Medications</p>
              <ul className="space-y-2 text-gray-600">
                <li>✔ Consultation-based medication</li>
                <li>✔ Combination therapy</li>
                <li>✔ Symptom-specific treatment</li>
              </ul>
            </div>

            <div>
              <p className="font-medium mb-2">Lifestyle Recommendations</p>
              <ul className="space-y-2 text-gray-600">
                <li>✔ Regular monitoring</li>
                <li>✔ Healthy diet</li>
                <li>✔ Stress management</li>
                <li>✔ Specialist consultation</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-lg text-sm text-yellow-800">
          <strong>Important Disclaimer:</strong> This analysis is based on a machine learning model and is for educational purposes only. Always consult a healthcare professional.
        </div>

        {/* Button */}
        <div className="text-center">
          <button
            onClick={onReset}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow hover:scale-105 transition"
          >
            New Analysis
          </button>
        </div>

      </div>
    </div>
  );
}