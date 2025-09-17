import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MappingConfidenceIndicator from '../../../components/ui/MappingConfidenceIndicator';

const SearchResults = ({ 
  results = [], 
  searchTerm = '',
  loading = false,
  onAddToPatient = () => {},
  onViewDetails = () => {},
  className = "" 
}) => {
  const [selectedResult, setSelectedResult] = useState(null);

  const mockResults = [
    {
      id: 1,
      ayushTerm: "Vata Dosha Imbalance",
      ayushSystem: "Ayurveda",
      ayushDescription: `Constitutional disorder characterized by excessive wind element causing dryness, movement irregularities, and nervous system dysfunction.\n\nSymptoms include joint pain, constipation, anxiety, insomnia, and digestive irregularities. Treatment focuses on grounding therapies, warm oil applications, and dietary modifications.`,
      icdCode: "QA02.0",
      icdTitle: "Traditional medicine constitutional disorders",
      icdDescription: "Disorders related to traditional medicine constitutional imbalances affecting multiple body systems",
      confidence: 92,
      similarity: 94,
      mappingType: "Semantic",
      lastUpdated: "2025-01-15",
      sources: ["AYUSH Terminology Database", "ICD-11 TM2 Classification"],
      relatedTerms: ["Vata Prakopa", "Vata Vriddhi", "Vata Kshaya"]
    },
    {
      id: 2,
      ayushTerm: "Vata Prakopa",
      ayushSystem: "Ayurveda",
      ayushDescription: `Aggravated wind element leading to digestive and neurological symptoms.\n\nManifests as bloating, gas, irregular bowel movements, restlessness, and mental agitation. Requires immediate balancing through specific dietary and lifestyle interventions.`,
      icdCode: "QA02.1",
      icdTitle: "Traditional medicine elemental imbalances",
      icdDescription: "Imbalances in traditional medicine elemental systems affecting physiological functions",
      confidence: 87,
      similarity: 89,
      mappingType: "Fuzzy",
      lastUpdated: "2025-01-12",
      sources: ["Classical Ayurvedic Texts", "Modern AYUSH Research"],
      relatedTerms: ["Pitta Prakopa", "Kapha Prakopa", "Tridosha Vitiation"]
    },
    {
      id: 3,
      ayushTerm: "Vata Vriddhi",
      ayushSystem: "Ayurveda", 
      ayushDescription: `Increased wind element causing joint pain, constipation, and anxiety.\n\nCharacterized by excessive dryness, cold sensations, and irregular functions. Treatment involves nourishing therapies, warm environments, and regular routines.`,
      icdCode: "QA02.2",
      icdTitle: "Traditional medicine systemic disorders",
      icdDescription: "Systemic disorders in traditional medicine affecting multiple organ systems",
      confidence: 83,
      similarity: 85,
      mappingType: "Exact",
      lastUpdated: "2025-01-10",
      sources: ["Charaka Samhita", "Sushruta Samhita"],
      relatedTerms: ["Vata Kshaya", "Vata Sama", "Vata Nirama"]
    }
  ];

  const displayResults = results?.length > 0 ? results : mockResults;

  const handleAddToPatient = (result) => {
    onAddToPatient({
      ayushTerm: result?.ayushTerm,
      icdCode: result?.icdCode,
      icdTitle: result?.icdTitle,
      confidence: result?.confidence,
      timestamp: new Date()?.toISOString()
    });
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-success';
    if (confidence >= 60) return 'text-warning';
    return 'text-error';
  };

  const getMappingTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'exact':
        return 'Target';
      case 'fuzzy':
        return 'Zap';
      case 'semantic':
        return 'Brain';
      default:
        return 'Search';
    }
  };

  if (loading) {
    return (
      <div className={`bg-card rounded-lg border border-border medical-shadow-sm p-8 ${className}`}>
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <div className="text-center">
            <h3 className="text-lg font-medium text-foreground mb-2">Processing Search</h3>
            <p className="text-sm text-muted-foreground">
              AI is analyzing AYUSH terminology and finding ICD-11 mappings...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (displayResults?.length === 0) {
    return (
      <div className={`bg-card rounded-lg border border-border medical-shadow-sm p-8 ${className}`}>
        <div className="text-center">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Results Found</h3>
          <p className="text-sm text-muted-foreground mb-4">
            No ICD-11 mappings found for "{searchTerm}". Try different keywords or check spelling.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Button variant="outline" iconName="Lightbulb" iconPosition="left">
              Try Example Terms
            </Button>
            <Button variant="outline" iconName="Settings" iconPosition="left">
              Adjust Filters
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Icon name="FileText" size={20} className="text-primary" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Search Results</h3>
            <p className="text-sm text-muted-foreground">
              Found {displayResults?.length} ICD-11 mapping{displayResults?.length !== 1 ? 's' : ''} for "{searchTerm}"
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>Updated {new Date()?.toLocaleDateString()}</span>
        </div>
      </div>
      {/* Results List */}
      <div className="space-y-4">
        {displayResults?.map((result, index) => (
          <div
            key={result?.id}
            className="bg-card rounded-lg border border-border medical-shadow-sm hover:medical-shadow-md medical-transition"
          >
            <div className="p-6">
              {/* Result Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-sm font-medium px-2 py-1 bg-primary/10 text-primary rounded-full">
                      #{index + 1}
                    </span>
                    <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full font-mono">
                      {result?.ayushSystem}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Icon name={getMappingTypeIcon(result?.mappingType)} size={12} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{result?.mappingType} Match</span>
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-foreground mb-1">
                    {result?.ayushTerm}
                  </h4>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="ArrowRight" size={14} />
                      <span className="font-mono text-primary">{result?.icdCode}</span>
                    </div>
                    <span>{result?.icdTitle}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end space-y-2">
                  <MappingConfidenceIndicator 
                    confidence={result?.confidence}
                    size="default"
                    showLabel={true}
                  />
                  <div className="text-xs text-muted-foreground">
                    {result?.similarity}% similarity
                  </div>
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                <div>
                  <h5 className="text-sm font-medium text-foreground mb-2 flex items-center space-x-2">
                    <Icon name="Leaf" size={14} className="text-accent" />
                    <span>AYUSH Description</span>
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {result?.ayushDescription}
                  </p>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-foreground mb-2 flex items-center space-x-2">
                    <Icon name="FileText" size={14} className="text-primary" />
                    <span>ICD-11 Description</span>
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {result?.icdDescription}
                  </p>
                </div>
              </div>

              {/* Related Terms */}
              {result?.relatedTerms && result?.relatedTerms?.length > 0 && (
                <div className="mb-4">
                  <h5 className="text-sm font-medium text-foreground mb-2 flex items-center space-x-2">
                    <Icon name="Link" size={14} className="text-muted-foreground" />
                    <span>Related Terms</span>
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {result?.relatedTerms?.map((term, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full hover:bg-accent/10 hover:text-accent medical-transition cursor-pointer"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={12} />
                    <span>Updated {result?.lastUpdated}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Database" size={12} />
                    <span>{result?.sources?.length || 0} sources</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewDetails(result)}
                    iconName="Eye"
                    iconPosition="left"
                  >
                    View Details
                  </Button>
                  
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleAddToPatient(result)}
                    iconName="UserPlus"
                    iconPosition="left"
                  >
                    Add to Patient
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;