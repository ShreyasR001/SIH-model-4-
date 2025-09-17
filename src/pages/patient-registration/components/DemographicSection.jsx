import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DemographicSection = ({ 
  formData, 
  onInputChange, 
  errors = {} 
}) => {
  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' }
  ];

  const bloodGroupOptions = [
    { value: 'A+', label: 'A+' },
    { value: 'A-', label: 'A-' },
    { value: 'B+', label: 'B+' },
    { value: 'B-', label: 'B-' },
    { value: 'AB+', label: 'AB+' },
    { value: 'AB-', label: 'AB-' },
    { value: 'O+', label: 'O+' },
    { value: 'O-', label: 'O-' },
    { value: 'unknown', label: 'Unknown' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-primary rounded-full"></div>
        <span>Demographic Information</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="First Name"
          type="text"
          placeholder="Enter first name"
          value={formData?.firstName || ''}
          onChange={(e) => onInputChange('firstName', e?.target?.value)}
          error={errors?.firstName}
          required
          className="mb-4"
        />
        
        <Input
          label="Last Name"
          type="text"
          placeholder="Enter last name"
          value={formData?.lastName || ''}
          onChange={(e) => onInputChange('lastName', e?.target?.value)}
          error={errors?.lastName}
          required
          className="mb-4"
        />
        
        <Input
          label="Date of Birth"
          type="date"
          value={formData?.dateOfBirth || ''}
          onChange={(e) => onInputChange('dateOfBirth', e?.target?.value)}
          error={errors?.dateOfBirth}
          required
          className="mb-4"
        />
        
        <Input
          label="Age"
          type="number"
          placeholder="Age will be calculated"
          value={formData?.age || ''}
          onChange={(e) => onInputChange('age', e?.target?.value)}
          error={errors?.age}
          disabled
          className="mb-4"
        />
        
        <Select
          label="Gender"
          options={genderOptions}
          value={formData?.gender || ''}
          onChange={(value) => onInputChange('gender', value)}
          error={errors?.gender}
          required
          placeholder="Select gender"
          className="mb-4"
        />
        
        <Select
          label="Blood Group"
          options={bloodGroupOptions}
          value={formData?.bloodGroup || ''}
          onChange={(value) => onInputChange('bloodGroup', value)}
          error={errors?.bloodGroup}
          placeholder="Select blood group"
          className="mb-4"
        />
        
        <Input
          label="Phone Number"
          type="tel"
          placeholder="+91 XXXXX XXXXX"
          value={formData?.phone || ''}
          onChange={(e) => onInputChange('phone', e?.target?.value)}
          error={errors?.phone}
          required
          className="mb-4"
        />
        
        <Input
          label="Email Address"
          type="email"
          placeholder="patient@example.com"
          value={formData?.email || ''}
          onChange={(e) => onInputChange('email', e?.target?.value)}
          error={errors?.email}
          className="mb-4"
        />
      </div>
      <div className="mt-4">
        <Input
          label="Address"
          type="text"
          placeholder="Complete address with city, state, pincode"
          value={formData?.address || ''}
          onChange={(e) => onInputChange('address', e?.target?.value)}
          error={errors?.address}
          required
          className="mb-4"
        />
      </div>
    </div>
  );
};

export default DemographicSection;