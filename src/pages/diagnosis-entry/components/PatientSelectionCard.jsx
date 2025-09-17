import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const PatientSelectionCard = ({ 
  selectedPatient, 
  onPatientSelect, 
  onNewPatient,
  className = "" 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock patient data
  const mockPatients = [
    {
      value: 'P001',
      label: 'Rajesh Kumar - P001',
      description: 'Age: 45, Male, Last Visit: 2025-01-15'
    },
    {
      value: 'P002',
      label: 'Priya Sharma - P002',
      description: 'Age: 32, Female, Last Visit: 2025-01-10'
    },
    {
      value: 'P003',
      label: 'Amit Patel - P003',
      description: 'Age: 58, Male, Last Visit: 2025-01-08'
    },
    {
      value: 'P004',
      label: 'Sunita Devi - P004',
      description: 'Age: 41, Female, Last Visit: 2025-01-05'
    },
    {
      value: 'P005',
      label: 'Vikram Singh - P005',
      description: 'Age: 29, Male, Last Visit: 2025-01-03'
    }
  ];

  const getPatientDetails = (patientId) => {
    const patient = mockPatients?.find(p => p?.value === patientId);
    if (!patient) return null;
    
    const [name, id] = patient?.label?.split(' - ');
    const details = patient?.description?.split(', ');
    const age = details?.[0]?.replace('Age: ', '');
    const gender = details?.[1];
    const lastVisit = details?.[2]?.replace('Last Visit: ', '');
    
    return { id: patientId, name, age, gender, lastVisit };
  };

  const selectedPatientDetails = selectedPatient ? getPatientDetails(selectedPatient) : null;

  return (
    <div className={`bg-card border border-border rounded-lg p-6 medical-shadow-sm ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="User" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Patient Selection</h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onNewPatient}
          iconName="UserPlus"
          iconPosition="left"
        >
          New Patient
        </Button>
      </div>
      <div className="space-y-4">
        <Select
          label="Search and Select Patient"
          placeholder="Type patient name or ID to search..."
          options={mockPatients}
          value={selectedPatient}
          onChange={onPatientSelect}
          searchable
          clearable
          description="Select an existing patient or create a new one"
        />

        {selectedPatientDetails && (
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="User" size={20} color="white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">
                  {selectedPatientDetails?.name}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Hash" size={14} />
                    <span>ID: {selectedPatientDetails?.id}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} />
                    <span>Age: {selectedPatientDetails?.age}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={14} />
                    <span>{selectedPatientDetails?.gender}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground mt-2">
                  <Icon name="Clock" size={14} />
                  <span>Last Visit: {selectedPatientDetails?.lastVisit}</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                iconName="ExternalLink"
                className="text-muted-foreground hover:text-foreground"
              />
            </div>
          </div>
        )}

        {!selectedPatient && (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="Search" size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">Please select a patient to continue with diagnosis entry</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientSelectionCard;