import { Heart, Activity } from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
}

export default function HomePage({ onStart }: HomePageProps) {
  return (
    <div
      className="min-h-screen bg-cover bg-right-bottom bg-no-repeat"
      style={{
        backgroundImage: "url('/Mediplus.jpg')",
        backgroundAttachment: "scroll",
      }}
    >
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-12">
          
          {/* Icons */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex gap-4">
              <div className="bg-red-100 p-4 rounded-full">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <Activity className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            GI vs Cardiac Decision Support
          </h1>
          <h2 className="text-xl text-center text-blue-600 mb-8">
            Using Machine Learning
          </h2>

          {/* Abstract */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <h3 className="font-semibold text-gray-800 mb-3">Abstract</h3>

            <p className="text-gray-700 leading-relaxed mb-4">
              This clinical decision support prototype utilizes machine learning algorithms
              to estimate the probability of symptoms being related to gastrointestinal (GI)
              or cardiac conditions. The system analyzes patient-reported symptoms, lifestyle
              habits, and clinical factors to provide probability-based risk assessment.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              By leveraging logistic regression modeling, the system evaluates key indicators
              such as chest pain, shortness of breath, acid reflux, and various risk factors
              to generate interpretable probability scores. This tool serves as an educational
              prototype demonstrating the application of machine learning in clinical symptom
              differentiation.
            </p>

            <p className="text-gray-700">
              <span className="font-semibold">Risk Assessment:</span> Evaluates patient age and lifestyle habits. <br />
              <span className="font-semibold">Symptom Analysis:</span> Cross-references pain location and nature. <br />
              <span className="font-semibold">ML Prediction:</span> Provides a probability-based diagnostic suggestion.
            </p>
          </div>

          {/* Disclaimer */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <p className="text-sm text-yellow-800 font-medium text-center">
              <span className="font-bold">Disclaimer:</span> This is a prototype for educational purposes only.
              It is NOT a medical diagnosis tool and is not ready for use in actual medical decisions.
              Don't rely on this for real-world symptom assessment. Consulting a healthcare professional is always recommended.
            </p>
          </div>

          {/* Button */}
          <div className="text-center">
            <button
              onClick={onStart}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg
                         shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Start Analysis
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-sm text-gray-600">Input Factors</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-green-600 mb-2">ML</div>
              <div className="text-sm text-gray-600">Powered Algorithm</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-red-600 mb-2">Real-time</div>
              <div className="text-sm text-gray-600">Risk Assessment</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}