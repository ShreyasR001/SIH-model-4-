import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const InsuranceSection = ({ 
  formData, 
  onInputChange, 
  onCheckboxChange,
  errors = {} 
}) => {
  const insuranceProviders = [
    { value: 'lic', label: 'Life Insurance Corporation (LIC)' },
    { value: 'icici', label: 'ICICI Lombard' },
    { value: 'hdfc', label: 'HDFC ERGO' },
    { value: 'bajaj', label: 'Bajaj Allianz' },
    { value: 'star', label: 'Star Health Insurance' },
    { value: 'max', label: 'Max Bupa' },
    { value: 'apollo', label: 'Apollo Munich' },
    { value: 'government', label: 'Government Scheme' },
    { value: 'other', label: 'Other' }
  ];

  const governmentSchemes = [
    { id: 'ayushman', label: 'Ayushman Bharat (PM-JAY)' },
    { id: 'cghs', label: 'Central Government Health Scheme (CGHS)' },
    { id: 'esic', label: 'Employee State Insurance Corporation (ESIC)' },
    { id: 'state', label: 'State Government Health Scheme' },
    { id: 'railway', label: 'Railway Medical Benefit' },
    { id: 'defense', label: 'Defense Medical Services' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-secondary rounded-full"></div>
        <span>Insurance & EMR Integration</span>
      </h3>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Primary Insurance Provider"
            options={insuranceProviders}
            value={formData?.insuranceProvider || ''}
            onChange={(value) => onInputChange('insuranceProvider', value)}
            error={errors?.insuranceProvider}
            placeholder="Select insurance provider"
            className="mb-4"
          />
          
          <Input
            label="Policy Number"
            type="text"
            placeholder="Insurance policy number"
            value={formData?.policyNumber || ''}
            onChange={(e) => onInputChange('policyNumber', e?.target?.value)}
            error={errors?.policyNumber}
            className="mb-4"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Policy Holder Name"
            type="text"
            placeholder="Name as per insurance policy"
            value={formData?.policyHolderName || ''}
            onChange={(e) => onInputChange('policyHolderName', e?.target?.value)}
            error={errors?.policyHolderName}
            className="mb-4"
          />
          
          <Input
            label="Group/Employee ID"
            type="text"
            placeholder="Group or employee identification"
            value={formData?.groupId || ''}
            onChange={(e) => onInputChange('groupId', e?.target?.value)}
            error={errors?.groupId}
            className="mb-4"
          />
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Government Health Schemes</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {governmentSchemes?.map((scheme) => (
              <Checkbox
                key={scheme?.id}
                label={scheme?.label}
                checked={formData?.governmentSchemes?.[scheme?.id] || false}
                onChange={(e) => onCheckboxChange('governmentSchemes', scheme?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Aadhaar Number"
            type="text"
            placeholder="XXXX XXXX XXXX"
            value={formData?.aadhaarNumber || ''}
            onChange={(e) => onInputChange('aadhaarNumber', e?.target?.value)}
            error={errors?.aadhaarNumber}
            description="For government scheme verification"
            className="mb-4"
          />
          
          <Input
            label="PAN Number"
            type="text"
            placeholder="ABCDE1234F"
            value={formData?.panNumber || ''}
            onChange={(e) => onInputChange('panNumber', e?.target?.value)}
            error={errors?.panNumber}
            description="For tax and insurance purposes"
            className="mb-4"
          />
        </div>
        
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-3">EMR Integration Settings</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Hospital Registration ID"
              type="text"
              placeholder="Existing hospital patient ID"
              value={formData?.hospitalId || ''}
              onChange={(e) => onInputChange('hospitalId', e?.target?.value)}
              error={errors?.hospitalId}
              description="Link to existing EMR system"
              className="mb-4"
            />
            
            <Input
              label="External EMR Reference"
              type="text"
              placeholder="External system patient reference"
              value={formData?.emrReference || ''}
              onChange={(e) => onInputChange('emrReference', e?.target?.value)}
              error={errors?.emrReference}
              description="For system integration"
              className="mb-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsuranceSection;