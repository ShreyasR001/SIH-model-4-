import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PatientContextBar from '../../components/ui/PatientContextBar';
import PatientTable from './components/PatientTable';
import PatientStatsPanel from './components/PatientStatsPanel';
import PatientFilterPanel from './components/PatientFilterPanel';
import PatientProfileModal from './components/PatientProfileModal';
import BulkActionsToolbar from './components/BulkActionsToolbar';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';

const PatientManagement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedPatients, setSelectedPatients] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileModalPatient, setProfileModalPatient] = useState(null);
  const [filters, setFilters] = useState({});

  // Mock patient data
  const [patients] = useState([
    {
      id: "PAT001",
      name: "Rajesh Kumar",
      age: 45,
      gender: "Male",
      registrationDate: "2024-08-15",
      lastVisit: "2024-09-10",
      recentDiagnosis: "Vata Dosha Imbalance",
      ayushSystem: "Ayurveda",
      contact: "+91 9876543210",
      address: "123 Gandhi Nagar, Delhi",
      mappingConfidence: 85,
      icdMapping: {
        code: "TM2.A1.23",
        title: "Constitutional imbalance - Vata predominant"
      },
      diagnosisHistory: [
        {
          condition: "Vata Dosha Imbalance",
          system: "Ayurveda",
          date: "2024-09-10",
          confidence: 85
        },
        {
          condition: "Pitta Aggravation",
          system: "Ayurveda", 
          date: "2024-07-22",
          confidence: 78
        },
        {
          condition: "Digestive Weakness",
          system: "Ayurveda",
          date: "2024-06-15",
          confidence: 82
        }
      ]
    },
    {
      id: "PAT002",
      name: "Priya Sharma",
      age: 32,
      gender: "Female",
      registrationDate: "2024-08-20",
      lastVisit: "2024-09-12",
      recentDiagnosis: "Kapha Excess Syndrome",
      ayushSystem: "Ayurveda",
      contact: "+91 9876543211",
      address: "456 Lotus Colony, Mumbai",
      mappingConfidence: 92,
      icdMapping: {
        code: "TM2.A2.15",
        title: "Constitutional excess - Kapha predominant"
      },
      diagnosisHistory: [
        {
          condition: "Kapha Excess Syndrome",
          system: "Ayurveda",
          date: "2024-09-12",
          confidence: 92
        },
        {
          condition: "Respiratory Congestion",
          system: "Ayurveda",
          date: "2024-08-25",
          confidence: 88
        }
      ]
    },
    {
      id: "PAT003",
      name: "Mohammed Ali",
      age: 58,
      gender: "Male",
      registrationDate: "2024-07-10",
      lastVisit: "2024-09-08",
      recentDiagnosis: "Mizaj Imbalance - Sanguine",
      ayushSystem: "Unani",
      contact: "+91 9876543212",
      address: "789 Crescent Road, Hyderabad",
      mappingConfidence: 76,
      icdMapping: {
        code: "TM2.U1.08",
        title: "Temperamental imbalance - Sanguine type"
      },
      diagnosisHistory: [
        {
          condition: "Mizaj Imbalance - Sanguine",
          system: "Unani",
          date: "2024-09-08",
          confidence: 76
        },
        {
          condition: "Heat Excess Condition",
          system: "Unani",
          date: "2024-08-12",
          confidence: 81
        }
      ]
    },
    {
      id: "PAT004",
      name: "Lakshmi Devi",
      age: 41,
      gender: "Female",
      registrationDate: "2024-09-01",
      lastVisit: "2024-09-14",
      recentDiagnosis: "Vali Noi - Wind Disorder",
      ayushSystem: "Siddha",
      contact: "+91 9876543213",
      address: "321 Temple Street, Chennai",
      mappingConfidence: 89,
      icdMapping: {
        code: "TM2.S1.12",
        title: "Wind humor disorder - Primary type"
      },
      diagnosisHistory: [
        {
          condition: "Vali Noi - Wind Disorder",
          system: "Siddha",
          date: "2024-09-14",
          confidence: 89
        }
      ]
    },
    {
      id: "PAT005",
      name: "Arjun Patel",
      age: 29,
      gender: "Male",
      registrationDate: "2024-08-25",
      lastVisit: "2024-09-11",
      recentDiagnosis: "Pitta Prakopa",
      ayushSystem: "Ayurveda",
      contact: "+91 9876543214",
      address: "654 Garden View, Ahmedabad",
      mappingConfidence: 94,
      icdMapping: {
        code: "TM2.A1.45",
        title: "Fire humor aggravation - Acute type"
      },
      diagnosisHistory: [
        {
          condition: "Pitta Prakopa",
          system: "Ayurveda",
          date: "2024-09-11",
          confidence: 94
        },
        {
          condition: "Hyperacidity",
          system: "Ayurveda",
          date: "2024-08-28",
          confidence: 87
        }
      ]
    }
  ]);

  // Mock statistics
  const [stats] = useState({
    totalPatients: 5,
    newThisMonth: 2,
    activeDiagnoses: 5,
    ayushDistribution: {
      ayurveda: 3,
      siddha: 1,
      unani: 1
    },
    recentActivity: [
      {
        description: "New patient registered: Lakshmi Devi",
        timestamp: "2 hours ago",
        icon: "UserPlus",
        color: "text-success",
        bgColor: "bg-success/10"
      },
      {
        description: "Diagnosis updated for Arjun Patel",
        timestamp: "4 hours ago",
        icon: "FileText",
        color: "text-primary",
        bgColor: "bg-primary/10"
      },
      {
        description: "ICD mapping completed for Mohammed Ali",
        timestamp: "1 day ago",
        icon: "CheckCircle",
        color: "text-success",
        bgColor: "bg-success/10"
      },
      {
        description: "Patient profile updated: Priya Sharma",
        timestamp: "2 days ago",
        icon: "Edit",
        color: "text-warning",
        bgColor: "bg-warning/10"
      }
    ]
  });

  const [filteredPatients, setFilteredPatients] = useState(patients);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleViewPatient = (patient) => {
    setProfileModalPatient(patient);
    setShowProfileModal(true);
  };

  const handleAddDiagnosis = (patient) => {
    navigate('/diagnosis-entry', { state: { patient } });
  };

  const handleViewHistory = (patient) => {
    navigate('/mapping-history', { state: { patient } });
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // Apply filters to patients
    let filtered = [...patients];
    
    // Apply date range filter
    if (newFilters?.dateRange?.startDate || newFilters?.dateRange?.endDate) {
      filtered = filtered?.filter(patient => {
        const regDate = new Date(patient.registrationDate);
        const start = newFilters?.dateRange?.startDate ? new Date(newFilters.dateRange.startDate) : null;
        const end = newFilters?.dateRange?.endDate ? new Date(newFilters.dateRange.endDate) : null;
        
        if (start && regDate < start) return false;
        if (end && regDate > end) return false;
        return true;
      });
    }
    
    // Apply AYUSH system filter
    const selectedSystems = Object.entries(newFilters?.ayushSystems || {})?.filter(([_, selected]) => selected)?.map(([system, _]) => system);
    
    if (selectedSystems?.length > 0) {
      filtered = filtered?.filter(patient => 
        selectedSystems?.some(system => 
          patient?.ayushSystem?.toLowerCase()?.includes(system)
        )
      );
    }
    
    // Apply age range filter
    if (newFilters?.ageRange?.min || newFilters?.ageRange?.max) {
      filtered = filtered?.filter(patient => {
        const age = patient?.age;
        const min = newFilters?.ageRange?.min ? parseInt(newFilters?.ageRange?.min) : 0;
        const max = newFilters?.ageRange?.max ? parseInt(newFilters?.ageRange?.max) : 150;
        return age >= min && age <= max;
      });
    }
    
    // Apply gender filter
    const selectedGenders = Object.entries(newFilters?.gender || {})?.filter(([_, selected]) => selected)?.map(([gender, _]) => gender);
    
    if (selectedGenders?.length > 0) {
      filtered = filtered?.filter(patient => 
        selectedGenders?.some(gender => 
          patient?.gender?.toLowerCase() === gender?.toLowerCase()
        )
      );
    }
    
    setFilteredPatients(filtered);
  };

  const handleSelectAll = () => {
    setSelectedPatients(filteredPatients?.map(p => p?.id));
  };

  const handleDeselectAll = () => {
    setSelectedPatients([]);
  };

  const handleBulkExport = async (patientIds) => {
    // Mock export functionality
    console.log('Exporting patients:', patientIds);
    // In real app, this would trigger download
  };

  const handleBulkDelete = (patientIds) => {
    // Mock delete functionality
    console.log('Deleting patients:', patientIds);
    setSelectedPatients([]);
  };

  const quickActions = [
    {
      label: "Register Patient",
      icon: "UserPlus",
      variant: "default",
      onClick: () => navigate('/patient-registration')
    },
    {
      label: "Search Terms",
      icon: "Search",
      variant: "outline",
      onClick: () => navigate('/ayush-term-search')
    },
    {
      label: "View History",
      icon: "History",
      variant: "outline",
      onClick: () => navigate('/mapping-history')
    },
    {
      label: "Export Data",
      icon: "Download",
      variant: "outline",
      onClick: () => handleBulkExport(filteredPatients?.map(p => p?.id))
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {selectedPatient && (
        <PatientContextBar
          patient={selectedPatient}
          onClearPatient={() => setSelectedPatient(null)}
          onSwitchPatient={() => setShowProfileModal(true)}
        />
      )}
      <main className={`${selectedPatient ? 'pt-32' : 'pt-16'} pb-8`}>
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Patient Management</h1>
              <p className="text-muted-foreground mt-1">
                Manage patient records and diagnosis history for AYUSH-ICD mapping
              </p>
            </div>
            
            <QuickActionToolbar
              actions={quickActions}
              context="patient"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Panel - Statistics */}
            <div className="lg:col-span-1">
              <PatientStatsPanel stats={stats} />
            </div>

            {/* Right Panel - Patient Table */}
            <div className="lg:col-span-3 space-y-6">
              {/* Filters */}
              <PatientFilterPanel
                onFiltersChange={handleFiltersChange}
                totalResults={filteredPatients?.length}
                isVisible={showFilters}
                onToggle={() => setShowFilters(!showFilters)}
              />

              {/* Bulk Actions */}
              <BulkActionsToolbar
                selectedPatients={selectedPatients}
                totalPatients={filteredPatients?.length}
                onSelectAll={handleSelectAll}
                onDeselectAll={handleDeselectAll}
                onBulkExport={handleBulkExport}
                onBulkDelete={handleBulkDelete}
                isVisible={filteredPatients?.length > 0}
              />

              {/* Patient Table */}
              <PatientTable
                patients={filteredPatients}
                onViewPatient={handleViewPatient}
                onAddDiagnosis={handleAddDiagnosis}
                onViewHistory={handleViewHistory}
                loading={loading}
              />
            </div>
          </div>
        </div>
      </main>
      {/* Patient Profile Modal */}
      <PatientProfileModal
        patient={profileModalPatient}
        isOpen={showProfileModal}
        onClose={() => {
          setShowProfileModal(false);
          setProfileModalPatient(null);
        }}
        onAddDiagnosis={handleAddDiagnosis}
        onViewHistory={handleViewHistory}
      />
    </div>
  );
};

export default PatientManagement;