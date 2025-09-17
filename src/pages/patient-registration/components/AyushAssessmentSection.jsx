import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AyushAssessmentSection = ({ 
  formData, 
  onInputChange, 
  onCheckboxChange,
  errors = {} 
}) => {
  const constitutionOptions = [
    { value: 'vata', label: 'Vata Prakriti' },
    { value: 'pitta', label: 'Pitta Prakriti' },
    { value: 'kapha', label: 'Kapha Prakriti' },
    { value: 'vata-pitta', label: 'Vata-Pitta' },
    { value: 'pitta-kapha', label: 'Pitta-Kapha' },
    { value: 'vata-kapha', label: 'Vata-Kapha' },
    { value: 'tridosha', label: 'Tridosha Balanced' }
  ];

  const ayushSystems = [
    { id: 'ayurveda', label: 'Ayurveda' },
    { id: 'siddha', label: 'Siddha' },
    { id: 'unani', label: 'Unani' },
    { id: 'homeopathy', label: 'Homeopathy' },
    { id: 'naturopathy', label: 'Naturopathy' },
    { id: 'yoga', label: 'Yoga Therapy' }
  ];

  const pulseTypes = [
    { value: 'normal', label: 'Normal (Sama)' },
    { value: 'fast', label: 'Fast (Druta)' },
    { value: 'slow', label: 'Slow (Manda)' },
    { value: 'irregular', label: 'Irregular (Vishama)' },
    { value: 'weak', label: 'Weak (Alpa)' },
    { value: 'strong', label: 'Strong (Balavan)' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-success rounded-full"></div>
        <span>AYUSH Assessment</span>
      </h3>
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Preferred AYUSH Systems</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ayushSystems?.map((system) => (
              <Checkbox
                key={system?.id}
                label={system?.label}
                checked={formData?.ayushSystems?.[system?.id] || false}
                onChange={(e) => onCheckboxChange('ayushSystems', system?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Constitutional Type (Prakriti)"
            options={constitutionOptions}
            value={formData?.constitution || ''}
            onChange={(value) => onInputChange('constitution', value)}
            error={errors?.constitution}
            placeholder="Select constitutional type"
            description="Based on Ayurvedic assessment"
            className="mb-4"
          />
          
          <Select
            label="Pulse Type (Nadi)"
            options={pulseTypes}
            value={formData?.pulseType || ''}
            onChange={(value) => onInputChange('pulseType', value)}
            error={errors?.pulseType}
            placeholder="Select pulse characteristics"
            description="Traditional pulse diagnosis"
            className="mb-4"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Digestive Fire (Agni) Status"
            type="text"
            placeholder="e.g., Sama Agni, Vishama Agni, Tikshna Agni"
            value={formData?.agniStatus || ''}
            onChange={(e) => onInputChange('agniStatus', e?.target?.value)}
            error={errors?.agniStatus}
            description="Current digestive capacity"
            className="mb-4"
          />
          
          <Input
            label="Elimination Pattern (Mala)"
            type="text"
            placeholder="Bowel and urinary patterns"
            value={formData?.malaPattern || ''}
            onChange={(e) => onInputChange('malaPattern', e?.target?.value)}
            error={errors?.malaPattern}
            description="Waste elimination assessment"
            className="mb-4"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Sleep Pattern (Nidra)"
            type="text"
            placeholder="Sleep quality and duration"
            value={formData?.sleepPattern || ''}
            onChange={(e) => onInputChange('sleepPattern', e?.target?.value)}
            error={errors?.sleepPattern}
            description="Sleep assessment for dosha balance"
            className="mb-4"
          />
          
          <Input
            label="Mental State (Manas)"
            type="text"
            placeholder="Sattva, Rajas, Tamas assessment"
            value={formData?.mentalState || ''}
            onChange={(e) => onInputChange('mentalState', e?.target?.value)}
            error={errors?.mentalState}
            description="Psychological constitution"
            className="mb-4"
          />
        </div>
        
        <Input
          label="Traditional Diagnosis History"
          type="text"
          placeholder="Previous AYUSH diagnoses and treatments"
          value={formData?.traditionalDiagnosis || ''}
          onChange={(e) => onInputChange('traditionalDiagnosis', e?.target?.value)}
          error={errors?.traditionalDiagnosis}
          description="Include Sanskrit/traditional terms if known"
          className="mb-4"
        />
      </div>
    </div>
  );
};

export default AyushAssessmentSection;