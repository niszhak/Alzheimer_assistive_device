import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import FloatingActionButton from './components/FloatingActionButton';
import Dashboard from './pages/Dashboard';
import PatientProfilePage from './pages/PatientProfilePage';
import GPSTracking from './pages/GPSTracking';
import Messaging from './pages/Messaging';
import Reminders from './pages/Reminders';
import Emergency from './pages/Emergency';
import Monitoring from './pages/Monitoring';
import VoiceAssistant from './pages/VoiceAssistant';
import { usePatientData } from './hooks/usePatientData';

function App() {
  const { patient, loading } = usePatientData();

  const handleEmergency = () => {
    // Trigger emergency alert
    console.log('Emergency activated!');
  };

  const handleQuickReminder = () => {
    // Open quick reminder modal
    console.log('Quick reminder opened!');
  };

  const handleQuickMessage = () => {
    // Open quick message modal
    console.log('Quick message opened!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-orange-700 font-medium">Loading patient data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard patient={patient} />} />
          <Route path="/profile" element={<PatientProfilePage />} />
          <Route path="/gps" element={<GPSTracking />} />
          <Route path="/messaging" element={<Messaging />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/voice" element={<VoiceAssistant />} />
        </Routes>
      </Layout>
      <FloatingActionButton
        onEmergency={handleEmergency}
        onQuickReminder={handleQuickReminder}
        onQuickMessage={handleQuickMessage}
      />
    </>
  );
}

export default App;