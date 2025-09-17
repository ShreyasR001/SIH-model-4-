import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import SearchSuggestionPanel from '../../../components/ui/SearchSuggestionPanel';

const DiagnosisInputForm = ({ 
  onMappingSearch, 
  selectedPatient,
  onDiagnosisSubmit,
  className = "" 
}) => {
  const [formData, setFormData] = useState({
    ayushSystem: '',
    diagnosisTerm: '',
    diagnosisDate: new Date()?.toISOString()?.split('T')?.[0],
    severity: '',
    clinicalNotes: ''
  });
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const ayushSystemOptions = [
    { value: 'ayurveda', label: 'Ayurveda', description: 'Traditional Indian medicine system' },
    { value: 'siddha', label: 'Siddha', description: 'Traditional Tamil medicine system' },
    { value: 'unani', label: 'Unani', description: 'Traditional Greco-Arabic medicine system' }
  ];

  const severityOptions = [
    { value: 'mild', label: 'Mild', description: 'Minor symptoms, minimal impact' },
    { value: 'moderate', label: 'Moderate', description: 'Noticeable symptoms, some impact' },
    { value: 'severe', label: 'Severe', description: 'Significant symptoms, major impact' },
    { value: 'critical', label: 'Critical', description: 'Life-threatening condition' }
  ];

  // Mock AYUSH terms for suggestions
  const mockAyushTerms = [
    'Vata Dosha Imbalance',
    'Pitta Dosha Excess',
    'Kapha Dosha Stagnation',
    'Ama Accumulation',
    'Agni Mandya',
    'Ojas Depletion',
    'Prana Vata Disturbance',
    'Sadhaka Pitta Imbalance',
    'Tarpaka Kapha Excess',
    'Majja Dhatu Kshaya',
    'Rakta Pitta',
    'Udana Vata Vikruti'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'diagnosisTerm' && value?.length > 2) {
      setIsSearching(true);
      // Simulate API search delay
      setTimeout(() => {
        const filteredTerms = mockAyushTerms?.filter(term => 
          term?.toLowerCase()?.includes(value?.toLowerCase())
        );
        setSuggestions(filteredTerms?.slice(0, 5));
        setShowSuggestions(true);
        setIsSearching(false);
        
        // Trigger mapping search if term is selected
        if (filteredTerms?.length > 0) {
          onMappingSearch(value, formData?.ayushSystem);
        }
      }, 500);
    } else if (field === 'diagnosisTerm' && value?.length <= 2) {
      setShowSuggestions(false);
      setSuggestions([]);
    }
  };

  const handleSuggestionSelect = (suggestion) => {
    setFormData(prev => ({ ...prev, diagnosisTerm: suggestion }));
    setShowSuggestions(false);
    onMappingSearch(suggestion, formData?.ayushSystem);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!selectedPatient) {
      alert('Please select a patient first');
      return;
    }
    if (!formData?.diagnosisTerm || !formData?.ayushSystem) {
      alert('Please fill in required fields');
      return;
    }
    onDiagnosisSubmit(formData);
  };

  const exampleTerms = [
    'Vata Dosha Imbalance',
    'Pitta Excess',
    'Kapha Stagnation',
    'Ama Toxicity',
    'Agni Weakness'
  ];

  return (
    <div className={`bg-card border border-border rounded-lg p-6 medical-shadow-sm ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="FileText" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Diagnosis Entry</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="AYUSH System"
            placeholder="Select medical system"
            options={ayushSystemOptions}
            value={formData?.ayushSystem}
            onChange={(value) => handleInputChange('ayushSystem', value)}
            required
            description="Choose the traditional medicine system"
          />

          <Input
            label="Diagnosis Date"
            type="date"
            value={formData?.diagnosisDate}
            onChange={(e) => handleInputChange('diagnosisDate', e?.target?.value)}
            required
            description="Date of diagnosis"
          />
        </div>

        <div className="relative">
          <Input
            label="AYUSH Diagnosis Term"
            type="text"
            placeholder="Enter traditional medicine diagnosis..."
            value={formData?.diagnosisTerm}
            onChange={(e) => handleInputChange('diagnosisTerm', e?.target?.value)}
            required
            description="Type the AYUSH terminology for AI-powered ICD-11 mapping"
          />
          
          <SearchSuggestionPanel
            suggestions={suggestions?.map(term => ({ term }))}
            isVisible={showSuggestions}
            onSelectSuggestion={(suggestion) => handleSuggestionSelect(suggestion?.term)}
            loading={isSearching}
          />
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="Lightbulb" size={16} className="text-warning" />
            <span className="text-sm font-medium text-foreground">Example Terms</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {exampleTerms?.map((term, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSuggestionSelect(term)}
                className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs hover:bg-primary/20 medical-transition"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <Select
          label="Severity Assessment"
          placeholder="Select severity level"
          options={severityOptions}
          value={formData?.severity}
          onChange={(value) => handleInputChange('severity', value)}
          required
          description="Clinical severity of the condition"
        />

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Clinical Notes
          </label>
          <textarea
            value={formData?.clinicalNotes}
            onChange={(e) => handleInputChange('clinicalNotes', e?.target?.value)}
            placeholder="Additional clinical observations, symptoms, and treatment notes..."
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent medical-transition"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Optional detailed clinical documentation
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Shield" size={16} />
            <span>All entries are logged for audit compliance</span>
          </div>
          
          <div className="flex space-x-3">
            <Button
              type="button"
              variant="outline"
              iconName="Save"
              iconPosition="left"
            >
              Save Draft
            </Button>
            <Button
              type="submit"
              variant="default"
              iconName="Plus"
              iconPosition="left"
              disabled={!selectedPatient || !formData?.diagnosisTerm || !formData?.ayushSystem}
            >
              Add Diagnosis
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default DiagnosisInputForm;