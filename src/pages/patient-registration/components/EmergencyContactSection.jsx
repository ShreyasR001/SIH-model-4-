import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const EmergencyContactSection = ({ 
  formData, 
  onInputChange, 
  errors = {} 
}) => {
  const relationshipOptions = [
    { value: 'spouse', label: 'Spouse' },
    { value: 'parent', label: 'Parent' },
    { value: 'child', label: 'Child' },
    { value: 'sibling', label: 'Sibling' },
    { value: 'friend', label: 'Friend' },
    { value: 'guardian', label: 'Guardian' },
    { value: 'other', label: 'Other' }
  ];

  const priorityOptions = [
    { value: 'primary', label: 'Primary Contact' },
    { value: 'secondary', label: 'Secondary Contact' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-warning rounded-full"></div>
        <span>Emergency Contact Information</span>
      </h3>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Emergency Contact Name"
            type="text"
            placeholder="Full name of emergency contact"
            value={formData?.emergencyContactName || ''}
            onChange={(e) => onInputChange('emergencyContactName', e?.target?.value)}
            error={errors?.emergencyContactName}
            required
            className="mb-4"
          />
          
          <Select
            label="Relationship"
            options={relationshipOptions}
            value={formData?.emergencyRelationship || ''}
            onChange={(value) => onInputChange('emergencyRelationship', value)}
            error={errors?.emergencyRelationship}
            required
            placeholder="Select relationship"
            className="mb-4"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Emergency Contact Phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            value={formData?.emergencyPhone || ''}
            onChange={(e) => onInputChange('emergencyPhone', e?.target?.value)}
            error={errors?.emergencyPhone}
            required
            className="mb-4"
          />
          
          <Input
            label="Alternative Phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX (Optional)"
            value={formData?.emergencyAltPhone || ''}
            onChange={(e) => onInputChange('emergencyAltPhone', e?.target?.value)}
            error={errors?.emergencyAltPhone}
            className="mb-4"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Emergency Contact Email"
            type="email"
            placeholder="emergency@example.com"
            value={formData?.emergencyEmail || ''}
            onChange={(e) => onInputChange('emergencyEmail', e?.target?.value)}
            error={errors?.emergencyEmail}
            className="mb-4"
          />
          
          <Select
            label="Contact Priority"
            options={priorityOptions}
            value={formData?.emergencyPriority || 'primary'}
            onChange={(value) => onInputChange('emergencyPriority', value)}
            error={errors?.emergencyPriority}
            placeholder="Select priority level"
            className="mb-4"
          />
        </div>
        
        <Input
          label="Emergency Contact Address"
          type="text"
          placeholder="Complete address of emergency contact"
          value={formData?.emergencyAddress || ''}
          onChange={(e) => onInputChange('emergencyAddress', e?.target?.value)}
          error={errors?.emergencyAddress}
          className="mb-4"
        />
        
        <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-2">Medical Alert Information</h4>
          <Input
            label="Medical Alerts"
            type="text"
            placeholder="Critical allergies, conditions, or special instructions"
            value={formData?.medicalAlerts || ''}
            onChange={(e) => onInputChange('medicalAlerts', e?.target?.value)}
            error={errors?.medicalAlerts}
            description="Information crucial for emergency responders"
            className="mb-4"
          />
        </div>
      </div>
    </div>
  );
};

export default EmergencyContactSection;