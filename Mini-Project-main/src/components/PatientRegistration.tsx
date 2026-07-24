import { useState } from 'react';
import { User, Stethoscope } from 'lucide-react';
import { PatientInfo } from '../types/patient';

interface PatientRegistrationProps {
  onSubmit: (patientInfo: PatientInfo) => void;
  onBack: () => void;
}

export default function PatientRegistration({ onSubmit, onBack }: PatientRegistrationProps) {
  const [formData, setFormData] = useState<PatientInfo>({
    name: '',
    patientId: '',
    gender: 'male',
    age: 40,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Patient name is required';
    }
    if (!formData.patientId.trim()) {
      newErrors.patientId = 'Patient ID is required';
    }
    if (formData.age < 18 || formData.age > 120) {
      newErrors.age = 'Please enter a valid age (18-120)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-right-bottom bg-no-repeat py-8" style={{backgroundImage: 'url(/Mediplus.jpg)', backgroundAttachment: 'scroll'}}>
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          <button
            onClick={onBack}
            className="text-blue-600 hover:text-blue-700 mb-6 font-medium"
          >
            ← Back to Home
          </button>

          <div className="flex items-center justify-center mb-8">
            <div className="bg-blue-100 p-4 rounded-full">
              <Stethoscope className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Patient Registration</h2>
          <p className="text-center text-gray-600 mb-8">Please provide your information to proceed with symptom assessment</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Patient Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                placeholder="Enter full name"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  errors.name ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white'
                }`}
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Patient ID *</label>
              <input
                type="text"
                value={formData.patientId}
                onChange={(e) => {
                  setFormData({ ...formData, patientId: e.target.value });
                  if (errors.patientId) setErrors({ ...errors, patientId: '' });
                }}
                placeholder="e.g., P-12345"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  errors.patientId ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white'
                }`}
              />
              {errors.patientId && <p className="text-red-600 text-sm mt-1">{errors.patientId}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'male' | 'female' | 'other' })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Age (years) *</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    min="18"
                    max="120"
                    value={formData.age}
                    onChange={(e) => {
                      const age = parseInt(e.target.value) || 40;
                      setFormData({ ...formData, age });
                      if (errors.age) setErrors({ ...errors, age: '' });
                    }}
                    className={`flex-1 px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      errors.age ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white'
                    }`}
                  />
                </div>
                {errors.age && <p className="text-red-600 text-sm mt-1">{errors.age}</p>}
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mt-6">
              <div className="flex gap-2">
                <User className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-700">This information will be used only for this assessment session.</p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg
                       shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Continue to Symptom Assessment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
