import React from 'react';
import PatientProfile from '../components/PatientProfile';
import { usePatientData } from '../hooks/usePatientData';

const PatientProfilePage: React.FC = () => {
  const { patient, loading, updatePatient } = usePatientData();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-orange-700 font-medium">Loading patient profile...</p>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="text-center py-12">
        <p className="text-orange-700">No patient data available.</p>
      </div>
    );
  }

  return <PatientProfile patient={patient} onUpdatePatient={updatePatient} />;
};

export default PatientProfilePage;