export interface Patient {
  id: string;
  basicInfo: {
    fullName: string;
    profilePhoto?: string;
    dateOfBirth: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    languagePreference: string;
  };
  medicalInfo: {
    alzheimerStage: 'early' | 'moderate' | 'severe';
    diagnosisDate: string;
    otherConditions: string[];
    allergies: string[];
    bloodGroup: string;
    medications: Medication[];
    assistiveDevices: string[];
  };
  contacts: {
    primaryCaregiver: Contact;
    emergencyContacts: Contact[];
    doctorContact: Contact;
    preferredHospital: string;
  };
  personalizedCare: {
    dailyRoutine: RoutineItem[];
    dietRestrictions: string[];
    dietPreferences: string[];
    hobbies: string[];
    triggers: string[];
    calmingMethods: string[];
  };
  safetySettings: {
    gpsEnabled: boolean;
    fallDetectionEnabled: boolean;
    geofenceZones: GeofenceZone[];
    medicalHistoryFiles: string[];
  };
  caregiverNotes: CaregiverNote[];
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  timeSlots: string[];
}

export interface Contact {
  name: string;
  relationship: string;
  phone: string;
  email: string;
}

export interface RoutineItem {
  time: string;
  activity: string;
  priority: 'high' | 'medium' | 'low';
}

export interface GeofenceZone {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
  active: boolean;
  color: string;
}

export interface CaregiverNote {
  id: string;
  timestamp: string;
  type: 'mood' | 'observation' | 'behavior' | 'medical';
  content: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'caregiver' | 'patient';
  timestamp: string;
  type: 'text' | 'voice';
  audioUrl?: string;
}

export interface DeviceStatus {
  batteryLevel: number;
  connectionStatus: 'online' | 'offline' | 'removed' | 'disconnected';
  lastSeen: string;
  gpsEnabled: boolean;
  fallDetectionEnabled: boolean;
}