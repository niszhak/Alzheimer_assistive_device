import { useState, useEffect } from 'react';
import { Patient } from '../types';

// Mock patient data
const mockPatient: Patient = {
  id: 'patient-001',
  basicInfo: {
    fullName: 'Margaret Johnson',
    profilePhoto: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    dateOfBirth: '1945-03-15',
    age: 79,
    gender: 'female',
    languagePreference: 'English'
  },
  medicalInfo: {
    alzheimerStage: 'moderate',
    diagnosisDate: '2021-08-12',
    otherConditions: ['Hypertension', 'Arthritis'],
    allergies: ['Penicillin', 'Shellfish'],
    bloodGroup: 'O+',
    medications: [
      { name: 'Donepezil', dosage: '10mg', frequency: 'Once daily', timeSlots: ['08:00'] },
      { name: 'Memantine', dosage: '20mg', frequency: 'Twice daily', timeSlots: ['08:00', '20:00'] },
      { name: 'Lisinopril', dosage: '5mg', frequency: 'Once daily', timeSlots: ['08:00'] }
    ],
    assistiveDevices: ['Walking cane', 'GPS tracker watch', 'Medication dispenser']
  },
  contacts: {
    primaryCaregiver: {
      name: 'Sarah Johnson',
      relationship: 'Daughter',
      phone: '(555) 123-4567',
      email: 'sarah.johnson@email.com'
    },
    emergencyContacts: [
      { name: 'Michael Johnson', relationship: 'Son', phone: '(555) 234-5678', email: 'michael.j@email.com' },
      { name: 'Dr. Emily Chen', relationship: 'Primary Doctor', phone: '(555) 345-6789', email: 'dr.chen@hospital.com' }
    ],
    doctorContact: {
      name: 'Dr. Emily Chen',
      relationship: 'Neurologist',
      phone: '(555) 345-6789',
      email: 'dr.chen@hospital.com'
    },
    preferredHospital: 'St. Mary\'s Medical Center'
  },
  personalizedCare: {
    dailyRoutine: [
      { time: '07:00', activity: 'Wake up & morning hygiene', priority: 'high' },
      { time: '08:00', activity: 'Breakfast & medications', priority: 'high' },
      { time: '10:00', activity: 'Light exercise/walk', priority: 'medium' },
      { time: '12:00', activity: 'Lunch', priority: 'high' },
      { time: '14:00', activity: 'Rest/nap time', priority: 'medium' },
      { time: '16:00', activity: 'Social activities', priority: 'low' },
      { time: '18:00', activity: 'Dinner', priority: 'high' },
      { time: '20:00', activity: 'Evening medications', priority: 'high' },
      { time: '21:00', activity: 'Bedtime routine', priority: 'high' }
    ],
    dietRestrictions: ['Low sodium', 'Diabetic-friendly'],
    dietPreferences: ['Soft foods', 'Warm meals', 'Familiar flavors'],
    hobbies: ['Listening to classical music', 'Looking at photo albums', 'Light gardening'],
    triggers: ['Loud noises', 'Crowded spaces', 'Sudden changes in routine'],
    calmingMethods: ['Classical music', 'Gentle touch', 'Familiar voices', 'Photo albums']
  },
  safetySettings: {
    gpsEnabled: true,
    fallDetectionEnabled: true,
    geofenceZones: [
      { id: '1', name: 'Home', latitude: 40.7128, longitude: -74.0060, radius: 100, active: true, color: '#10B981' },
      { id: '2', name: 'Hospital', latitude: 40.7589, longitude: -73.9851, radius: 50, active: true, color: '#3B82F6' },
      { id: '3', name: 'Park', latitude: 40.7831, longitude: -73.9712, radius: 75, active: false, color: '#F59E0B' }
    ],
    medicalHistoryFiles: ['medical_history_2023.pdf', 'brain_scan_results.pdf']
  },
  caregiverNotes: [
    {
      id: '1',
      timestamp: '2024-01-15T10:30:00Z',
      type: 'mood',
      content: 'Margaret seemed more confused this morning, had difficulty recognizing the kitchen.',
      tags: ['confusion', 'spatial-disorientation']
    },
    {
      id: '2',
      timestamp: '2024-01-15T14:15:00Z',
      type: 'behavior',
      content: 'Responded well to classical music during lunch. Ate full meal.',
      tags: ['music-therapy', 'appetite', 'positive-response']
    },
    {
      id: '3',
      timestamp: '2024-01-14T20:45:00Z',
      type: 'medical',
      content: 'Took evening medications without resistance. Blood pressure normal.',
      tags: ['medication-compliance', 'vital-signs']
    }
  ]
};

export const usePatientData = () => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPatient(mockPatient);
      setLoading(false);
    }, 1000);
  }, []);

  const updatePatient = (updatedPatient: Patient) => {
    setPatient(updatedPatient);
  };

  const addCaregiverNote = (note: Omit<CaregiverNote, 'id' | 'timestamp'>) => {
    if (!patient) return;
    
    const newNote: CaregiverNote = {
      ...note,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };

    setPatient({
      ...patient,
      caregiverNotes: [newNote, ...patient.caregiverNotes]
    });
  };

  return {
    patient,
    loading,
    updatePatient,
    addCaregiverNote
  };
};