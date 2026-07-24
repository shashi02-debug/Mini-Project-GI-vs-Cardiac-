import { createClient } from '@supabase/supabase-js';

// Production apps would use real environment variables here
// For demonstration and to keep the app compiling without failing:
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-url.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function saveAssessmentResult(patientInfo: any, result: any, inputs: any) {
  try {
    const { error } = await supabase
      .from('assessments')
      .insert([
        {
          patient_id: patientInfo.patientId,
          patient_name: patientInfo.name,
          age: patientInfo.age,
          gender: patientInfo.gender,
          cardiac_risk: result.cardiacRisk,
          gi_risk: result.giRisk,
          symptoms: inputs,
          created_at: new Date().toISOString()
        }
      ]);
      
    if (error) {
      console.error('Error saving to Supabase:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Exception saving to Supabase:', err);
    return false;
  }
}
