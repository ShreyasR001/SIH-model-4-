import React from 'react';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const MedicalHistorySection = ({ 
  formData, 
  onInputChange, 
  onCheckboxChange,
  errors = {} 
}) => {
  const commonConditions = [
    { id: 'diabetes', label: 'Diabetes' },
    { id: 'hypertension', label: 'Hypertension' },
    { id: 'heartDisease', label: 'Heart Disease' },
    { id: 'asthma', label: 'Asthma' },
    { id: 'arthritis', label: 'Arthritis' },
    { id: 'thyroid', label: 'Thyroid Disorders' },
    { id: 'kidneyDisease', label: 'Kidney Disease' },
    { id: 'liverDisease', label: 'Liver Disease' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-accent rounded-full"></div>
        <span>Medical History</span>
      </h3>
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Known Medical Conditions</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {commonConditions?.map((condition) => (
              <Checkbox
                key={condition?.id}
                label={condition?.label}
                checked={formData?.medicalConditions?.[condition?.id] || false}
                onChange={(e) => onCheckboxChange('medicalConditions', condition?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Current Medications"
            type="text"
            placeholder="List current medications (comma separated)"
            value={formData?.currentMedications || ''}
            onChange={(e) => onInputChange('currentMedications', e?.target?.value)}
            error={errors?.currentMedications}
            description="Include dosage and frequency if known"
            className="mb-4"
          />
          
          <Input
            label="Known Allergies"
            type="text"
            placeholder="Drug allergies, food allergies, etc."
            value={formData?.allergies || ''}
            onChange={(e) => onInputChange('allergies', e?.target?.value)}
            error={errors?.allergies}
            description="Specify type and severity if known"
            className="mb-4"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Previous Surgeries"
            type="text"
            placeholder="List previous surgeries with dates"
            value={formData?.previousSurgeries || ''}
            onChange={(e) => onInputChange('previousSurgeries', e?.target?.value)}
            error={errors?.previousSurgeries}
            className="mb-4"
          />
          
          <Input
            label="Family Medical History"
            type="text"
            placeholder="Hereditary conditions, family diseases"
            value={formData?.familyHistory || ''}
            onChange={(e) => onInputChange('familyHistory', e?.target?.value)}
            error={errors?.familyHistory}
            className="mb-4"
          />
        </div>
        
        <Input
          label="Additional Medical Notes"
          type="text"
          placeholder="Any other relevant medical information"
          value={formData?.medicalNotes || ''}
          onChange={(e) => onInputChange('medicalNotes', e?.target?.value)}
          error={errors?.medicalNotes}
          className="mb-4"
        />
      </div>
    </div>
  );
};

export default MedicalHistorySection;