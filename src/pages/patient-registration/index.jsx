import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import DemographicSection from './components/DemographicSection';
import MedicalHistorySection from './components/MedicalHistorySection';
import AyushAssessmentSection from './components/AyushAssessmentSection';
import EmergencyContactSection from './components/EmergencyContactSection';
import InsuranceSection from './components/InsuranceSection';
import RegistrationActions from './components/RegistrationActions';

const PatientRegistration = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [errors, setErrors] = useState({});
  const [activeSection, setActiveSection] = useState('demographic');
  const [formData, setFormData] = useState({
    // Demographic data
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    age: '',
    gender: '',
    bloodGroup: '',
    phone: '',
    email: '',
    address: '',
    
    // Medical history
    medicalConditions: {},
    currentMedications: '',
    allergies: '',
    previousSurgeries: '',
    familyHistory: '',
    medicalNotes: '',
    
    // AYUSH assessment
    ayushSystems: {},
    constitution: '',
    pulseType: '',
    agniStatus: '',
    malaPattern: '',
    sleepPattern: '',
    mentalState: '',
    traditionalDiagnosis: '',
    
    // Emergency contact
    emergencyContactName: '',
    emergencyRelationship: '',
    emergencyPhone: '',
    emergencyAltPhone: '',
    emergencyEmail: '',
    emergencyPriority: 'primary',
    emergencyAddress: '',
    medicalAlerts: '',
    
    // Insurance
    insuranceProvider: '',
    policyNumber: '',
    policyHolderName: '',
    groupId: '',
    governmentSchemes: {},
    aadhaarNumber: '',
    panNumber: '',
    hospitalId: '',
    emrReference: ''
  });

  // Calculate age when date of birth changes
  useEffect(() => {
    if (formData?.dateOfBirth) {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today?.getFullYear() - birthDate?.getFullYear();
      const monthDiff = today?.getMonth() - birthDate?.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today?.getDate() < birthDate?.getDate())) {
        setFormData(prev => ({ ...prev, age: (age - 1)?.toString() }));
      } else {
        setFormData(prev => ({ ...prev, age: age?.toString() }));
      }
    }
  }, [formData?.dateOfBirth]);

  // Auto-save functionality
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (hasUnsavedChanges) {
        handleAutoSave();
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearTimeout(autoSaveTimer);
  }, [formData, hasUnsavedChanges]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setHasUnsavedChanges(true);
    
    // Clear error for this field
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleCheckboxChange = (category, field, checked) => {
    setFormData(prev => ({
      ...prev,
      [category]: {
        ...prev?.[category],
        [field]: checked
      }
    }));
    setHasUnsavedChanges(true);
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Required demographic fields
    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData?.gender) newErrors.gender = 'Gender is required';
    if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!formData?.address?.trim()) newErrors.address = 'Address is required';
    
    // Email validation
    if (formData?.email && !/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    if (formData?.phone && !/^\+?[\d\s-()]{10,}$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    // Emergency contact validation
    if (!formData?.emergencyContactName?.trim()) {
      newErrors.emergencyContactName = 'Emergency contact name is required';
    }
    if (!formData?.emergencyRelationship) {
      newErrors.emergencyRelationship = 'Emergency contact relationship is required';
    }
    if (!formData?.emergencyPhone?.trim()) {
      newErrors.emergencyPhone = 'Emergency contact phone is required';
    }
    
    // Aadhaar validation
    if (formData?.aadhaarNumber && !/^\d{4}\s?\d{4}\s?\d{4}$/?.test(formData?.aadhaarNumber)) {
      newErrors.aadhaarNumber = 'Please enter a valid Aadhaar number';
    }
    
    // PAN validation
    if (formData?.panNumber && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/?.test(formData?.panNumber)) {
      newErrors.panNumber = 'Please enter a valid PAN number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleAutoSave = async () => {
    try {
      // Mock auto-save to localStorage
      localStorage.setItem('patientRegistrationDraft', JSON.stringify(formData));
      console.log('Auto-saved patient registration data');
    } catch (error) {
      console.error('Auto-save failed:', error);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Mock save operation
      await new Promise(resolve => setTimeout(resolve, 1000));
      localStorage.setItem('patientRegistrationDraft', JSON.stringify(formData));
      setHasUnsavedChanges(false);
      console.log('Patient registration saved as draft');
    } catch (error) {
      console.error('Save failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveAndContinue = async () => {
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    try {
      // Mock patient registration
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const patientId = `PAT${Date.now()}`;
      const registeredPatient = {
        ...formData,
        id: patientId,
        registrationDate: new Date()?.toISOString(),
        status: 'active'
      };
      
      // Save to mock database
      const existingPatients = JSON.parse(localStorage.getItem('registeredPatients') || '[]');
      existingPatients?.push(registeredPatient);
      localStorage.setItem('registeredPatients', JSON.stringify(existingPatients));
      
      // Clear draft
      localStorage.removeItem('patientRegistrationDraft');
      setHasUnsavedChanges(false);
      
      console.log('Patient registered successfully:', registeredPatient);
      
      // Navigate to patient management or diagnosis entry
      navigate('/patient-management', { 
        state: { 
          newPatient: registeredPatient,
          message: 'Patient registered successfully!' 
        } 
      });
    } catch (error) {
      console.error('Registration failed:', error);
      setErrors({ general: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (hasUnsavedChanges) {
      const confirmLeave = window.confirm('You have unsaved changes. Are you sure you want to leave?');
      if (!confirmLeave) return;
    }
    navigate('/dashboard');
  };

  const handleReset = () => {
    const confirmReset = window.confirm('Are you sure you want to reset the form? All data will be lost.');
    if (confirmReset) {
      setFormData({
        firstName: '', lastName: '', dateOfBirth: '', age: '', gender: '', bloodGroup: '',
        phone: '', email: '', address: '', medicalConditions: {}, currentMedications: '',
        allergies: '', previousSurgeries: '', familyHistory: '', medicalNotes: '',
        ayushSystems: {}, constitution: '', pulseType: '', agniStatus: '', malaPattern: '',
        sleepPattern: '', mentalState: '', traditionalDiagnosis: '', emergencyContactName: '',
        emergencyRelationship: '', emergencyPhone: '', emergencyAltPhone: '', emergencyEmail: '',
        emergencyPriority: 'primary', emergencyAddress: '', medicalAlerts: '', insuranceProvider: '',
        policyNumber: '', policyHolderName: '', groupId: '', governmentSchemes: {},
        aadhaarNumber: '', panNumber: '', hospitalId: '', emrReference: ''
      });
      setErrors({});
      setHasUnsavedChanges(false);
      setActiveSection('demographic');
    }
  };

  const sections = [
    { id: 'demographic', label: 'Demographics', icon: 'User' },
    { id: 'medical', label: 'Medical History', icon: 'FileText' },
    { id: 'ayush', label: 'AYUSH Assessment', icon: 'Leaf' },
    { id: 'emergency', label: 'Emergency Contact', icon: 'Phone' },
    { id: 'insurance', label: 'Insurance & EMR', icon: 'Shield' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="UserPlus" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Patient Registration</h1>
                <p className="text-muted-foreground">Create comprehensive patient profile for AYUSH-ICD mapping</p>
              </div>
            </div>
            
            {/* Progress Indicator */}
            <div className="flex items-center space-x-2 mt-4">
              {sections?.map((section, index) => (
                <React.Fragment key={section?.id}>
                  <button
                    onClick={() => setActiveSection(section?.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium medical-transition ${
                      activeSection === section?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
                    }`}
                  >
                    <Icon name={section?.icon} size={16} />
                    <span className="hidden sm:inline">{section?.label}</span>
                  </button>
                  {index < sections?.length - 1 && (
                    <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Form Sections */}
          <div className="space-y-6">
            {activeSection === 'demographic' && (
              <DemographicSection
                formData={formData}
                onInputChange={handleInputChange}
                errors={errors}
              />
            )}
            
            {activeSection === 'medical' && (
              <MedicalHistorySection
                formData={formData}
                onInputChange={handleInputChange}
                onCheckboxChange={handleCheckboxChange}
                errors={errors}
              />
            )}
            
            {activeSection === 'ayush' && (
              <AyushAssessmentSection
                formData={formData}
                onInputChange={handleInputChange}
                onCheckboxChange={handleCheckboxChange}
                errors={errors}
              />
            )}
            
            {activeSection === 'emergency' && (
              <EmergencyContactSection
                formData={formData}
                onInputChange={handleInputChange}
                errors={errors}
              />
            )}
            
            {activeSection === 'insurance' && (
              <InsuranceSection
                formData={formData}
                onInputChange={handleInputChange}
                onCheckboxChange={handleCheckboxChange}
                errors={errors}
              />
            )}

            {/* Navigation Between Sections */}
            <div className="flex justify-between items-center py-4">
              <button
                onClick={() => {
                  const currentIndex = sections?.findIndex(s => s?.id === activeSection);
                  if (currentIndex > 0) {
                    setActiveSection(sections?.[currentIndex - 1]?.id);
                  }
                }}
                disabled={activeSection === 'demographic'}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium medical-transition ${
                  activeSection === 'demographic' ?'text-muted-foreground cursor-not-allowed' :'text-primary hover:bg-primary/10'
                }`}
              >
                <Icon name="ChevronLeft" size={16} />
                <span>Previous Section</span>
              </button>
              
              <button
                onClick={() => {
                  const currentIndex = sections?.findIndex(s => s?.id === activeSection);
                  if (currentIndex < sections?.length - 1) {
                    setActiveSection(sections?.[currentIndex + 1]?.id);
                  }
                }}
                disabled={activeSection === 'insurance'}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium medical-transition ${
                  activeSection === 'insurance' ?'text-muted-foreground cursor-not-allowed' :'text-primary hover:bg-primary/10'
                }`}
              >
                <span>Next Section</span>
                <Icon name="ChevronRight" size={16} />
              </button>
            </div>

            {/* Registration Actions */}
            <RegistrationActions
              onSave={handleSave}
              onSaveAndContinue={handleSaveAndContinue}
              onCancel={handleCancel}
              onReset={handleReset}
              isLoading={isLoading}
              hasUnsavedChanges={hasUnsavedChanges}
            />
          </div>

          {/* Error Display */}
          {errors?.general && (
            <div className="mt-6 p-4 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-center space-x-2 text-error">
                <Icon name="AlertCircle" size={16} />
                <span className="text-sm font-medium">{errors?.general}</span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientRegistration;