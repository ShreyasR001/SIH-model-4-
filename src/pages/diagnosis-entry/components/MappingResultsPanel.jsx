import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MappingConfidenceIndicator from '../../../components/ui/MappingConfidenceIndicator';

const MappingResultsPanel = ({ 
  mappingResults = [], 
  searchTerm = '',
  isLoading = false,
  onSelectMapping,
  className = "" 
}) => {
  const [selectedMapping, setSelectedMapping] = useState(null);

  // Mock ICD-11 mapping results
  const mockMappings = searchTerm ? [
    {
      id: 'icd-001',
      icdCode: 'QA02.0',
      title: 'Constitutional disorders of body fluids',
      description: `Disorders characterized by imbalance in the fundamental body constituents according to traditional medicine systems. This includes conditions related to the three doshas (Vata, Pitta, Kapha) in Ayurveda, corresponding to wind, bile, and phlegm humors.\n\nClinical manifestations may include digestive disturbances, metabolic irregularities, and systemic constitutional symptoms.`,
      confidence: 92,
      similarity: 94,
      category: 'Traditional Medicine Disorders',
      mappingReason: 'Direct semantic match with Ayurvedic dosha imbalance terminology',
      clinicalNotes: 'High confidence mapping based on traditional medicine classification systems'
    },
    {
      id: 'icd-002',
      icdCode: 'QA02.1',
      title: 'Disorders of vital energy circulation',
      description: `Conditions affecting the flow and distribution of vital energy (Prana, Qi) throughout the body systems. Includes blockages, deficiencies, or excessive accumulation of life force energy.\n\nSymptoms typically involve fatigue, circulation issues, and functional disturbances without clear structural pathology.`,
      confidence: 87,
      similarity: 89,
      category: 'Functional Disorders',
      mappingReason: 'Strong correlation with energy-based diagnostic concepts',
      clinicalNotes: 'Suitable for functional disorders with traditional medicine etiology'
    },
    {
      id: 'icd-003',
      icdCode: 'QA02.2',
      title: 'Digestive fire disorders',
      description: `Conditions related to impaired digestive capacity and metabolic fire (Agni) according to traditional medicine principles. Encompasses various digestive and metabolic dysfunctions.\n\nPresentation includes poor digestion, irregular appetite, metabolic sluggishness, and accumulation of metabolic waste products.`,
      confidence: 78,
      similarity: 82,
      category: 'Digestive Disorders',
      mappingReason: 'Moderate match with digestive and metabolic terminology',
      clinicalNotes: 'Appropriate for digestive disorders with traditional medicine context'
    }
  ] : [];

  const handleSelectMapping = (mapping) => {
    setSelectedMapping(mapping);
    onSelectMapping(mapping);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 75) return 'text-warning';
    return 'text-error';
  };

  if (isLoading) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 medical-shadow-sm ${className}`}>
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="Search" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">ICD-11 Mapping Results</h3>
        </div>
        
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-muted-foreground">Searching ICD-11 mappings...</p>
          <p className="text-xs text-muted-foreground">AI-powered semantic analysis in progress</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 medical-shadow-sm ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Search" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">ICD-11 Mapping Results</h3>
        </div>
        {searchTerm && (
          <div className="text-sm text-muted-foreground">
            Results for: <span className="font-medium text-foreground">"{searchTerm}"</span>
          </div>
        )}
      </div>
      {!searchTerm ? (
        <div className="text-center py-12 text-muted-foreground">
          <Icon name="FileSearch" size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-sm mb-2">Enter AYUSH diagnosis term to see ICD-11 mappings</p>
          <p className="text-xs">AI-powered semantic matching will provide top suggestions</p>
        </div>
      ) : mockMappings?.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Icon name="AlertCircle" size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-sm mb-2">No ICD-11 mappings found</p>
          <p className="text-xs">Try different terminology or check spelling</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
            <span>{mockMappings?.length} mapping{mockMappings?.length !== 1 ? 's' : ''} found</span>
            <div className="flex items-center space-x-1">
              <Icon name="Zap" size={14} />
              <span>AI-powered matching</span>
            </div>
          </div>

          {mockMappings?.map((mapping) => (
            <div
              key={mapping?.id}
              className={`border rounded-lg p-4 medical-transition cursor-pointer ${
                selectedMapping?.id === mapping?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
              onClick={() => setSelectedMapping(mapping)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-mono text-sm font-semibold text-primary">
                      {mapping?.icdCode}
                    </span>
                    <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">
                      {mapping?.category}
                    </span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    {mapping?.title}
                  </h4>
                </div>
                
                <MappingConfidenceIndicator 
                  confidence={mapping?.confidence}
                  size="sm"
                  showLabel={true}
                />
              </div>

              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                {mapping?.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Target" size={12} />
                    <span>Similarity: {mapping?.similarity}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Brain" size={12} />
                    <span>AI Match</span>
                  </div>
                </div>

                <Button
                  variant={selectedMapping?.id === mapping?.id ? "default" : "outline"}
                  size="sm"
                  onClick={(e) => {
                    e?.stopPropagation();
                    handleSelectMapping(mapping);
                  }}
                  iconName={selectedMapping?.id === mapping?.id ? "Check" : "Plus"}
                  iconPosition="left"
                >
                  {selectedMapping?.id === mapping?.id ? "Selected" : "Select Mapping"}
                </Button>
              </div>

              {selectedMapping?.id === mapping?.id && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="bg-primary/5 rounded-lg p-3">
                    <div className="flex items-start space-x-2">
                      <Icon name="Info" size={16} className="text-primary mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground mb-1">
                          Mapping Rationale
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {mapping?.mappingReason}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {selectedMapping && (
            <div className="bg-success/5 border border-success/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="text-sm font-medium text-success">Mapping Selected</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {selectedMapping?.icdCode} - {selectedMapping?.title} has been selected for this diagnosis entry.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MappingResultsPanel;