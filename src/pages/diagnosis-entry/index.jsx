import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PatientContextBar from '../../components/ui/PatientContextBar';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import PatientSelectionCard from './components/PatientSelectionCard';
import DiagnosisInputForm from './components/DiagnosisInputForm';
import MappingResultsPanel from './components/MappingResultsPanel';
import DiagnosisConfirmationModal from './components/DiagnosisConfirmationModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DiagnosisEntry = () => {
  const navigate = useNavigate();
  const [selectedPatient, setSelectedPatient] = useState('');
  const [patientData, setPatientData] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mappingResults, setMappingResults] = useState([]);
  const [selectedMapping, setSelectedMapping] = useState(null);
  const [diagnosisData, setDiagnosisData] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [recentEntries, setRecentEntries] = useState([]);

  // Mock patient data
  const mockPatients = {
    'P001': { id: 'P001', name: 'Rajesh Kumar', age: '45', gender: 'Male', lastVisit: '2025-01-15' },
    'P002': { id: 'P002', name: 'Priya Sharma', age: '32', gender: 'Female', lastVisit: '2025-01-10' },
    'P003': { id: 'P003', name: 'Amit Patel', age: '58', gender: 'Male', lastVisit: '2025-01-08' },
    'P004': { id: 'P004', name: 'Sunita Devi', age: '41', gender: 'Female', lastVisit: '2025-01-05' },
    'P005': { id: 'P005', name: 'Vikram Singh', age: '29', gender: 'Male', lastVisit: '2025-01-03' }
  };

  // Mock recent diagnosis entries
  const mockRecentEntries = [
    {
      id: 'DE-001',
      patientName: 'Rajesh Kumar',
      diagnosisTerm: 'Vata Dosha Imbalance',
      icdCode: 'QA02.0',
      date: '2025-01-16',
      confidence: 92
    },
    {
      id: 'DE-002',
      patientName: 'Priya Sharma',
      diagnosisTerm: 'Pitta Excess',
      icdCode: 'QA02.1',
      date: '2025-01-15',
      confidence: 87
    }
  ];

  useEffect(() => {
    setRecentEntries(mockRecentEntries);
  }, []);

  const handlePatientSelect = (patientId) => {
    setSelectedPatient(patientId);
    setPatientData(mockPatients?.[patientId] || null);
    setSelectedMapping(null);
    setSearchTerm('');
  };

  const handleClearPatient = () => {
    setSelectedPatient('');
    setPatientData(null);
    setSelectedMapping(null);
    setSearchTerm('');
  };

  const handleNewPatient = () => {
    navigate('/patient-registration');
  };

  const handleMappingSearch = (term, ayushSystem) => {
    setSearchTerm(term);
    setIsSearching(true);
    setSelectedMapping(null);
    
    // Simulate API search delay
    setTimeout(() => {
      setIsSearching(false);
    }, 1000);
  };

  const handleSelectMapping = (mapping) => {
    setSelectedMapping(mapping);
  };

  const handleDiagnosisSubmit = (formData) => {
    if (!selectedMapping) {
      alert('Please select an ICD-11 mapping before submitting');
      return;
    }
    
    setDiagnosisData(formData);
    setShowConfirmation(true);
  };

  const handleConfirmDiagnosis = async (finalData) => {
    // Simulate API submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Add to recent entries
    const newEntry = {
      id: finalData?.entryId,
      patientName: patientData?.name,
      diagnosisTerm: finalData?.diagnosisTerm,
      icdCode: finalData?.icdMapping?.icdCode,
      date: new Date()?.toISOString()?.split('T')?.[0],
      confidence: finalData?.icdMapping?.confidence
    };
    
    setRecentEntries(prev => [newEntry, ...prev?.slice(0, 4)]);
    setShowConfirmation(false);
    
    // Reset form
    setSelectedMapping(null);
    setSearchTerm('');
    setDiagnosisData(null);
    
    alert('Diagnosis entry saved successfully!');
  };

  const quickActions = [
    {
      label: 'Patient Management',
      icon: 'Users',
      onClick: () => navigate('/patient-management'),
      variant: 'outline'
    },
    {
      label: 'Search Terms',
      icon: 'Search',
      onClick: () => navigate('/ayush-term-search'),
      variant: 'outline'
    },
    {
      label: 'View History',
      icon: 'History',
      onClick: () => navigate('/mapping-history'),
      variant: 'outline'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {patientData && (
        <PatientContextBar
          patient={patientData}
          onClearPatient={handleClearPatient}
          onSwitchPatient={() => setSelectedPatient('')}
        />
      )}
      <main className={`${patientData ? 'pt-32' : 'pt-16'} pb-8`}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Diagnosis Entry</h1>
                <p className="text-muted-foreground">
                  Record AYUSH diagnoses with automatic ICD-11 mapping for comprehensive patient care
                </p>
              </div>
              
              <div className="hidden md:flex items-center space-x-2">
                <div className="text-right text-sm text-muted-foreground">
                  <p>Today: {new Date()?.toLocaleDateString()}</p>
                  <p>Provider: Dr. Smith</p>
                </div>
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={20} color="white" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <QuickActionToolbar
            actions={quickActions}
            context="patient"
            className="mb-6"
          />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Patient Selection & Diagnosis Form */}
            <div className="xl:col-span-2 space-y-6">
              <PatientSelectionCard
                selectedPatient={selectedPatient}
                onPatientSelect={handlePatientSelect}
                onNewPatient={handleNewPatient}
              />

              {selectedPatient && (
                <DiagnosisInputForm
                  onMappingSearch={handleMappingSearch}
                  selectedPatient={selectedPatient}
                  onDiagnosisSubmit={handleDiagnosisSubmit}
                />
              )}
            </div>

            {/* Right Column - Mapping Results & Recent Entries */}
            <div className="space-y-6">
              <MappingResultsPanel
                mappingResults={mappingResults}
                searchTerm={searchTerm}
                isLoading={isSearching}
                onSelectMapping={handleSelectMapping}
              />

              {/* Recent Entries */}
              <div className="bg-card border border-border rounded-lg p-6 medical-shadow-sm">
                <div className="flex items-center space-x-2 mb-4">
                  <Icon name="Clock" size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Recent Entries</h3>
                </div>

                {recentEntries?.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Icon name="FileText" size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No recent diagnosis entries</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentEntries?.map((entry) => (
                      <div
                        key={entry?.id}
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted medical-transition"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {entry?.patientName}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {entry?.diagnosisTerm}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs font-mono text-primary">
                              {entry?.icdCode}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {entry?.date}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <div className="text-xs text-success font-medium">
                            {entry?.confidence}%
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="ExternalLink"
                            className="text-muted-foreground hover:text-foreground"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-card border border-border rounded-lg p-4 medical-shadow-sm">
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">Today's Entries</span>
              </div>
              <p className="text-2xl font-bold text-foreground mt-1">12</p>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4 medical-shadow-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Target" size={16} className="text-success" />
                <span className="text-sm text-muted-foreground">Avg. Confidence</span>
              </div>
              <p className="text-2xl font-bold text-foreground mt-1">89%</p>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4 medical-shadow-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-accent" />
                <span className="text-sm text-muted-foreground">Patients</span>
              </div>
              <p className="text-2xl font-bold text-foreground mt-1">8</p>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4 medical-shadow-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-warning" />
                <span className="text-sm text-muted-foreground">Avg. Time</span>
              </div>
              <p className="text-2xl font-bold text-foreground mt-1">3.2m</p>
            </div>
          </div>
        </div>
      </main>
      {/* Confirmation Modal */}
      <DiagnosisConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        diagnosisData={diagnosisData}
        selectedMapping={selectedMapping}
        patientData={patientData}
        onConfirm={handleConfirmDiagnosis}
      />
    </div>
  );
};

export default DiagnosisEntry;