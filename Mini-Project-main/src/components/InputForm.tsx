import { useState } from "react";
import {
  Heart, Wind, Droplets, Pizza, Flame, AlertCircle,
  Cigarette, Wine, Brain, Utensils, Armchair
} from "lucide-react";
import { SymptomInputs } from "../utils/mlModel";
import { PatientInfo } from "../types/patient";
import { getPrediction } from "../utils/api";

interface InputFormProps {
  onSubmit: (result: any) => void;
  onBack: () => void;
  patientInfo: PatientInfo;
}

export default function InputForm({ onSubmit, onBack, patientInfo }: InputFormProps) {

  const [inputs, setInputs] = useState<SymptomInputs>({
    chestPain: false,
    shortnessOfBreath: false,
    sweating: false,
    nausea: false,
    acidReflux: false,
    bloating: false,
    armJawPain: false,
    smoking: false,
    alcohol: false,
    oilyFood: false,
    sedentary: false,
    stress: false,
    age: patientInfo.age,
    gender: patientInfo.gender,
    diabetes: false,
    hypertension: false,
  });

  const update = (key: keyof SymptomInputs, value: boolean) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      chest_pain: inputs.chestPain ? 1 : 0,
      breath: inputs.shortnessOfBreath ? 1 : 0,
      sweating: inputs.sweating ? 1 : 0,
      nausea: inputs.nausea ? 1 : 0,
      reflux: inputs.acidReflux ? 1 : 0,
      bloating: inputs.bloating ? 1 : 0,
      smoking: inputs.smoking ? 1 : 0,
      alcohol: inputs.alcohol ? 1 : 0,
    };

    try {
      const result = await getPrediction({
        age: patientInfo.age,
        chest_pain: inputs.chestPain ? 1 : 0,
        breath: inputs.shortnessOfBreath ? 1 : 0,
        sweating: inputs.sweating ? 1 : 0,
        nausea: inputs.nausea ? 1 : 0,
        reflux: inputs.acidReflux ? 1 : 0,
        bloating: inputs.bloating ? 1 : 0,
        smoking: inputs.smoking ? 1 : 0,
        alcohol: inputs.alcohol ? 1 : 0,
        diabetes: inputs.diabetes ? 1 : 0,
        hypertension: inputs.hypertension ? 1 : 0,
      });
      onSubmit(result);
    } catch (err) {
      console.error(err);
    }
  };

  const Field = ({ label, icon: Icon, checked, onChange }: any) => (
    <label className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4"
      />
      <Icon className="w-5 h-5 text-gray-500" />
      <span>{label}</span>
    </label>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <button onClick={onBack} className="text-blue-600 mb-4">
          ← Back to Home
        </button>

        <h2 className="text-3xl font-bold mb-2">Symptom Assessment</h2>
        <p className="text-gray-600 mb-6">
          Please provide information about your symptoms and health factors
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Symptoms */}
          <div className="bg-red-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-600">
              <Heart className="w-5 h-5" /> Symptoms
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Chest Pain" icon={Heart} checked={inputs.chestPain} onChange={(v:any)=>update("chestPain",v)} />
              <Field label="Shortness of Breath" icon={Wind} checked={inputs.shortnessOfBreath} onChange={(v:any)=>update("shortnessOfBreath",v)} />
              <Field label="Sweating" icon={Droplets} checked={inputs.sweating} onChange={(v:any)=>update("sweating",v)} />
              <Field label="Nausea" icon={AlertCircle} checked={inputs.nausea} onChange={(v:any)=>update("nausea",v)} />
              <Field label="Acid Reflux" icon={Flame} checked={inputs.acidReflux} onChange={(v:any)=>update("acidReflux",v)} />
              <Field label="Bloating" icon={Pizza} checked={inputs.bloating} onChange={(v:any)=>update("bloating",v)} />
              <Field label="Arm/Jaw Pain" icon={AlertCircle} checked={inputs.armJawPain} onChange={(v:any)=>update("armJawPain",v)} />
            </div>
          </div>

          {/* Lifestyle */}
          <div className="bg-blue-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blue-600">
              <Brain className="w-5 h-5" /> Lifestyle Habits
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Smoking" icon={Cigarette} checked={inputs.smoking} onChange={(v:any)=>update("smoking",v)} />
              <Field label="Alcohol Consumption" icon={Wine} checked={inputs.alcohol} onChange={(v:any)=>update("alcohol",v)} />
              <Field label="Oily Food Consumption" icon={Utensils} checked={inputs.oilyFood} onChange={(v:any)=>update("oilyFood",v)} />
              <Field label="Sedentary Lifestyle" icon={Armchair} checked={inputs.sedentary} onChange={(v:any)=>update("sedentary",v)} />
              <Field label="High Stress" icon={Brain} checked={inputs.stress} onChange={(v:any)=>update("stress",v)} />
            </div>
          </div>

          {/* Clinical */}
          <div className="bg-green-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-green-700">
              Clinical Factors
            </h3>

            <div className="bg-white p-4 rounded-lg border mb-4">
              <p><strong>Patient:</strong> {patientInfo.name}</p>
              <p><strong>Age:</strong> {patientInfo.age} years</p>
              <p><strong>Gender:</strong> {patientInfo.gender}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Diabetes" icon={AlertCircle} checked={inputs.diabetes} onChange={(v:any)=>update("diabetes",v)} />
              <Field label="Hypertension" icon={Heart} checked={inputs.hypertension} onChange={(v:any)=>update("hypertension",v)} />
            </div>
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-10 py-3 rounded-xl shadow-lg hover:scale-105 transition"
            >
              Analyze Symptoms
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}