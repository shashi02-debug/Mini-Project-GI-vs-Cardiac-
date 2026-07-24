export interface PatientInfo {
  name: string;
  patientId: string;
  gender: 'male' | 'female' | 'other';
  age: number;
}
