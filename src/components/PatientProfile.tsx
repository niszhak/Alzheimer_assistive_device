import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Calendar, 
  Phone, 
  Heart, 
  Shield, 
  FileText, 
  Edit3,
  MapPin,
  Pill,
  AlertCircle,
  Clock,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Patient } from '../types';

interface PatientProfileProps {
  patient: Patient;
  onUpdatePatient: (patient: Patient) => void;
}

const PatientProfile: React.FC<PatientProfileProps> = ({ patient, onUpdatePatient }) => {
  const [activeSection, setActiveSection] = useState<string>('basic');
  const [isEditing, setIsEditing] = useState(false);

  const sections = [
    { id: 'basic', label: 'Basic Info', icon: User },
    { id: 'medical', label: 'Medical Info', icon: Heart },
    { id: 'contacts', label: 'Contacts', icon: Phone },
    { id: 'care', label: 'Personalized Care', icon: Shield },
    { id: 'safety', label: 'Safety Settings', icon: MapPin },
    { id: 'notes', label: 'Caregiver Notes', icon: FileText }
  ];

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'early': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'severe': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const renderBasicInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-yellow-100 to-orange-100">
          {patient.basicInfo.profilePhoto ? (
            <img 
              src={patient.basicInfo.profilePhoto} 
              alt={patient.basicInfo.fullName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User className="text-orange-600" size={32} />
            </div>
          )}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-orange-900">{patient.basicInfo.fullName}</h2>
          <p className="text-orange-600">Age {patient.basicInfo.age} • {patient.basicInfo.gender}</p>
          <p className="text-sm text-orange-500">ID: {patient.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar className="text-orange-600" size={16} />
            <span className="text-sm font-medium text-orange-700">Date of Birth</span>
          </div>
          <p className="text-orange-900 font-semibold">{patient.basicInfo.dateOfBirth}</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-orange-600">🌐</span>
            <span className="text-sm font-medium text-orange-700">Language</span>
          </div>
          <p className="text-orange-900 font-semibold">{patient.basicInfo.languagePreference}</p>
        </div>
      </div>
    </div>
  );

  const renderMedicalInfo = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-orange-900">Alzheimer's Information</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStageColor(patient.medicalInfo.alzheimerStage)}`}>
            {patient.medicalInfo.alzheimerStage} stage
          </span>
        </div>
        <p className="text-sm text-orange-600">Diagnosed: {patient.medicalInfo.diagnosisDate}</p>
        <p className="text-sm text-orange-600">Blood Group: {patient.medicalInfo.bloodGroup}</p>
      </div>

      <div>
        <h3 className="font-semibold text-orange-900 mb-3">Current Medications</h3>
        <div className="space-y-3">
          {patient.medicalInfo.medications.map((med, index) => (
            <div key={index} className="bg-white p-4 rounded-xl border border-yellow-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-orange-900">{med.name}</h4>
                <Pill className="text-orange-600" size={16} />
              </div>
              <p className="text-sm text-orange-600">{med.dosage} • {med.frequency}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {med.timeSlots.map((time, idx) => (
                  <span key={idx} className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                    {time}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {patient.medicalInfo.allergies.length > 0 && (
        <div>
          <h3 className="font-semibold text-orange-900 mb-3 flex items-center space-x-2">
            <AlertCircle className="text-red-500" size={16} />
            <span>Allergies</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {patient.medicalInfo.allergies.map((allergy, index) => (
              <span key={index} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                {allergy}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderContacts = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl">
        <h3 className="font-semibold text-orange-900 mb-3">Primary Caregiver</h3>
        <div className="space-y-2">
          <p className="text-orange-900 font-medium">{patient.contacts.primaryCaregiver.name}</p>
          <p className="text-sm text-orange-600">{patient.contacts.primaryCaregiver.relationship}</p>
          <p className="text-sm text-orange-600">{patient.contacts.primaryCaregiver.phone}</p>
          <p className="text-sm text-orange-600">{patient.contacts.primaryCaregiver.email}</p>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-orange-900 mb-3">Emergency Contacts</h3>
        <div className="space-y-3">
          {patient.contacts.emergencyContacts.map((contact, index) => (
            <div key={index} className="bg-white p-4 rounded-xl border border-yellow-200">
              <p className="font-medium text-orange-900">{contact.name}</p>
              <p className="text-sm text-orange-600">{contact.relationship}</p>
              <p className="text-sm text-orange-600">{contact.phone}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl">
        <h3 className="font-semibold text-orange-900 mb-3">Medical Team</h3>
        <div className="space-y-2">
          <p className="text-orange-900 font-medium">{patient.contacts.doctorContact.name}</p>
          <p className="text-sm text-orange-600">{patient.contacts.doctorContact.relationship}</p>
          <p className="text-sm text-orange-600">{patient.contacts.doctorContact.phone}</p>
        </div>
        <div className="mt-3 pt-3 border-t border-yellow-200">
          <p className="text-sm text-orange-600">Preferred Hospital:</p>
          <p className="font-medium text-orange-900">{patient.contacts.preferredHospital}</p>
        </div>
      </div>
    </div>
  );

  const renderPersonalizedCare = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-orange-900 mb-3">Daily Routine</h3>
        <div className="space-y-2">
          {patient.personalizedCare.dailyRoutine.map((item, index) => (
            <div key={index} className={`p-3 rounded-xl border ${getPriorityColor(item.priority)}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Clock size={16} />
                  <span className="font-medium">{item.time}</span>
                  <span>{item.activity}</span>
                </div>
                <span className="text-xs font-medium capitalize">{item.priority}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-orange-900 mb-3">Hobbies & Interests</h3>
          <div className="space-y-2">
            {patient.personalizedCare.hobbies.map((hobby, index) => (
              <div key={index} className="bg-green-50 text-green-800 px-3 py-2 rounded-lg text-sm">
                {hobby}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-orange-900 mb-3">Calming Methods</h3>
          <div className="space-y-2">
            {patient.personalizedCare.calmingMethods.map((method, index) => (
              <div key={index} className="bg-blue-50 text-blue-800 px-3 py-2 rounded-lg text-sm">
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-orange-900 mb-3 flex items-center space-x-2">
          <AlertCircle className="text-yellow-500" size={16} />
          <span>Known Triggers</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {patient.personalizedCare.triggers.map((trigger, index) => (
            <span key={index} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
              {trigger}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSafetySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
          <Shield className={`mx-auto mb-2 ${patient.safetySettings.gpsEnabled ? 'text-green-500' : 'text-gray-400'}`} size={24} />
          <p className="text-sm font-medium text-orange-900">GPS Tracking</p>
          <p className={`text-xs ${patient.safetySettings.gpsEnabled ? 'text-green-600' : 'text-gray-500'}`}>
            {patient.safetySettings.gpsEnabled ? 'Enabled' : 'Disabled'}
          </p>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl text-center">
          <AlertCircle className={`mx-auto mb-2 ${patient.safetySettings.fallDetectionEnabled ? 'text-green-500' : 'text-gray-400'}`} size={24} />
          <p className="text-sm font-medium text-orange-900">Fall Detection</p>
          <p className={`text-xs ${patient.safetySettings.fallDetectionEnabled ? 'text-green-600' : 'text-gray-500'}`}>
            {patient.safetySettings.fallDetectionEnabled ? 'Enabled' : 'Disabled'}
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-orange-900 mb-3">Geofence Zones</h3>
        <div className="space-y-3">
          {patient.safetySettings.geofenceZones.map((zone) => (
            <div key={zone.id} className="bg-white p-4 rounded-xl border border-yellow-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-orange-900">{zone.name}</h4>
                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: zone.color }}></div>
              </div>
              <p className="text-sm text-orange-600">{zone.radius}m radius</p>
              <p className="text-xs text-orange-500">
                {zone.latitude.toFixed(4)}, {zone.longitude.toFixed(4)}
              </p>
              <div className="mt-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  zone.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {zone.active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCaregiverNotes = () => (
    <div className="space-y-4">
      {patient.caregiverNotes.map((note) => (
        <motion.div
          key={note.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-4 rounded-xl border border-yellow-200"
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              note.type === 'mood' ? 'bg-purple-100 text-purple-800' :
              note.type === 'behavior' ? 'bg-blue-100 text-blue-800' :
              note.type === 'medical' ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {note.type}
            </span>
            <span className="text-xs text-orange-500">
              {new Date(note.timestamp).toLocaleDateString()} {new Date(note.timestamp).toLocaleTimeString()}
            </span>
          </div>
          <p className="text-orange-900 mb-2">{note.content}</p>
          <div className="flex flex-wrap gap-1">
            {note.tags.map((tag, index) => (
              <span key={index} className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                #{tag}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'basic': return renderBasicInfo();
      case 'medical': return renderMedicalInfo();
      case 'contacts': return renderContacts();
      case 'care': return renderPersonalizedCare();
      case 'safety': return renderSafetySettings();
      case 'notes': return renderCaregiverNotes();
      default: return renderBasicInfo();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-orange-900">Patient Profile</h1>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
        >
          <Edit3 size={16} />
          <span>{isEditing ? 'Save' : 'Edit'}</span>
        </button>
      </div>

      {/* Section Navigation */}
      <div className="bg-white rounded-2xl p-2 shadow-md">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 ${
                  activeSection === section.id
                    ? 'bg-gradient-to-br from-yellow-100 to-orange-100 text-orange-900'
                    : 'text-orange-600 hover:bg-yellow-50'
                }`}
              >
                <Icon size={20} className="mb-1" />
                <span className="text-xs font-medium">{section.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Content */}
      <motion.div
        key={activeSection}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl p-6 shadow-md"
      >
        {renderSectionContent()}
      </motion.div>
    </div>
  );
};

export default PatientProfile;