export interface SymptomInputs {
  chestPain: boolean;
  shortnessOfBreath: boolean;
  sweating: boolean;
  nausea: boolean;
  acidReflux: boolean;
  bloating: boolean;
  armJawPain: boolean;
  smoking: boolean;
  alcohol: boolean;
  oilyFood: boolean;
  sedentary: boolean;
  stress: boolean;
  age: number;
  gender: 'male' | 'female' | 'other';
  diabetes: boolean;
  hypertension: boolean;
}

export interface PredictionResult {
  cardiacRisk: number;
  giRisk: number;
  topFactors: Array<{ factor: string; impact: number; type: 'cardiac' | 'gi' }>;
}

// Weights generated from Python scikit-learn logistic regression model
const cardiacWeights = {
  ageRisk: 0.362,
  chestPain: 3.470,
  shortnessOfBreath: 0.013,
  sweating: 0.017,
  nausea: -0.056,
  acidReflux: -0.369,
  bloating: 0.004,
  armJawPain: 2.081,
  smoking: 1.700,
  alcohol: -0.002,
  oilyFood: 0.002,
  sedentary: 0.054,
  stress: 0.126,
  diabetes: -0.094,
  hypertension: 1.720,
  gender_male: 0.670,
  bias: -3.788
};

const giWeights = {
  ageRisk: -0.074,
  chestPain: 0.010,
  shortnessOfBreath: 0.143,
  sweating: -0.160,
  nausea: 1.759,
  acidReflux: 3.353,
  bloating: 3.345,
  armJawPain: 0.051,
  smoking: 0.143,
  alcohol: 0.130,
  oilyFood: 2.487,
  sedentary: 0.143,
  stress: 0.049,
  diabetes: -0.119,
  hypertension: 0.467,
  gender_male: -0.092,
  bias: -4.560
};

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

export function predictRisk(inputs: SymptomInputs): PredictionResult {
  const ageRisk = (inputs.age - 40) / 10;
  const isMale = inputs.gender === 'male' ? 1 : 0;
  const isFemale = inputs.gender === 'female';

  // Gender Bug Fix: Women often don't present with classic arm/jaw pain for cardiac events
  // We reduce the weight of armJawPain for women
  const armJawPainCardiacWeight = isFemale ? (cardiacWeights.armJawPain * 0.2) : cardiacWeights.armJawPain;

  let cardiacScore = cardiacWeights.bias;
  cardiacScore += inputs.chestPain ? cardiacWeights.chestPain : 0;
  cardiacScore += inputs.shortnessOfBreath ? cardiacWeights.shortnessOfBreath : 0;
  cardiacScore += inputs.sweating ? cardiacWeights.sweating : 0;
  cardiacScore += inputs.nausea ? cardiacWeights.nausea : 0;
  cardiacScore += inputs.acidReflux ? cardiacWeights.acidReflux : 0;
  cardiacScore += inputs.bloating ? cardiacWeights.bloating : 0;
  cardiacScore += inputs.armJawPain ? armJawPainCardiacWeight : 0;
  cardiacScore += inputs.smoking ? cardiacWeights.smoking : 0;
  cardiacScore += inputs.alcohol ? cardiacWeights.alcohol : 0;
  cardiacScore += inputs.oilyFood ? cardiacWeights.oilyFood : 0;
  cardiacScore += inputs.sedentary ? cardiacWeights.sedentary : 0;
  cardiacScore += inputs.stress ? cardiacWeights.stress : 0;
  cardiacScore += ageRisk * cardiacWeights.ageRisk;
  cardiacScore += inputs.diabetes ? cardiacWeights.diabetes : 0;
  cardiacScore += inputs.hypertension ? cardiacWeights.hypertension : 0;
  cardiacScore += isMale * cardiacWeights.gender_male;

  let giScore = giWeights.bias;
  giScore += inputs.chestPain ? giWeights.chestPain : 0;
  giScore += inputs.shortnessOfBreath ? giWeights.shortnessOfBreath : 0;
  giScore += inputs.sweating ? giWeights.sweating : 0;
  giScore += inputs.nausea ? giWeights.nausea : 0;
  giScore += inputs.acidReflux ? giWeights.acidReflux : 0;
  giScore += inputs.bloating ? giWeights.bloating : 0;
  giScore += inputs.armJawPain ? giWeights.armJawPain : 0;
  giScore += inputs.smoking ? giWeights.smoking : 0;
  giScore += inputs.alcohol ? giWeights.alcohol : 0;
  giScore += inputs.oilyFood ? giWeights.oilyFood : 0;
  giScore += inputs.sedentary ? giWeights.sedentary : 0;
  giScore += inputs.stress ? giWeights.stress : 0;
  giScore += ageRisk * giWeights.ageRisk;
  giScore += inputs.diabetes ? giWeights.diabetes : 0;
  giScore += inputs.hypertension ? giWeights.hypertension : 0;
  giScore += isMale * giWeights.gender_male;

  const cardiacProb = sigmoid(cardiacScore) * 100;
  const giProb = sigmoid(giScore) * 100;

  const factors: Array<{ factor: string; impact: number; type: 'cardiac' | 'gi' }> = [];

  if (inputs.chestPain) factors.push({ factor: 'Chest Pain', impact: cardiacWeights.chestPain, type: 'cardiac' });
  if (inputs.armJawPain) factors.push({ factor: 'Arm/Jaw Pain', impact: armJawPainCardiacWeight, type: 'cardiac' });
  if (inputs.shortnessOfBreath) factors.push({ factor: 'Shortness of Breath', impact: cardiacWeights.shortnessOfBreath, type: 'cardiac' });
  if (inputs.acidReflux) factors.push({ factor: 'Acid Reflux', impact: giWeights.acidReflux, type: 'gi' });
  if (inputs.bloating) factors.push({ factor: 'Bloating', impact: giWeights.bloating, type: 'gi' });
  if (inputs.oilyFood) factors.push({ factor: 'Oily Food', impact: giWeights.oilyFood, type: 'gi' });
  if (inputs.smoking) factors.push({ factor: 'Smoking', impact: cardiacWeights.smoking, type: 'cardiac' });
  if (inputs.hypertension) factors.push({ factor: 'Hypertension', impact: cardiacWeights.hypertension, type: 'cardiac' });
  if (inputs.diabetes) factors.push({ factor: 'Diabetes', impact: cardiacWeights.diabetes, type: 'cardiac' });
  if (inputs.nausea) factors.push({ factor: 'Nausea', impact: giWeights.nausea, type: 'gi' });
  if (inputs.gender === 'male') factors.push({ factor: 'Gender (Male)', impact: cardiacWeights.gender_male, type: 'cardiac' });

  // Filter out low impact factors and sort
  const significantFactors = factors.filter(f => Math.abs(f.impact) > 0.5);
  significantFactors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));

  return {
    cardiacRisk: Math.round(cardiacProb * 10) / 10,
    giRisk: Math.round(giProb * 10) / 10,
    topFactors: significantFactors.slice(0, 5),
  };
}
