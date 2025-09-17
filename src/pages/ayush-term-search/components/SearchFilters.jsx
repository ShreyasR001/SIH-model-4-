import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const SearchFilters = ({ 
  filters = {},
  onFiltersChange = () => {},
  onReset = () => {},
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localFilters, setLocalFilters] = useState({
    ayushSystem: filters?.ayushSystem || 'all',
    confidenceThreshold: filters?.confidenceThreshold || 60,
    matchingType: filters?.matchingType || 'fuzzy',
    bidirectional: filters?.bidirectional || false,
    includeDescriptions: filters?.includeDescriptions || true,
    sortBy: filters?.sortBy || 'confidence'
  });

  const ayushSystemOptions = [
    { value: 'all', label: 'All Systems' },
    { value: 'ayurveda', label: 'Ayurveda' },
    { value: 'siddha', label: 'Siddha' },
    { value: 'unani', label: 'Unani' },
    { value: 'homeopathy', label: 'Homeopathy' },
    { value: 'naturopathy', label: 'Naturopathy' }
  ];

  const confidenceOptions = [
    { value: 90, label: 'Very High (90%+)' },
    { value: 80, label: 'High (80%+)' },
    { value: 70, label: 'Medium (70%+)' },
    { value: 60, label: 'Low (60%+)' },
    { value: 0, label: 'All Results' }
  ];

  const matchingTypeOptions = [
    { value: 'exact', label: 'Exact Match' },
    { value: 'fuzzy', label: 'Fuzzy Match' },
    { value: 'semantic', label: 'Semantic Match' }
  ];

  const sortByOptions = [
    { value: 'confidence', label: 'Confidence Score' },
    { value: 'alphabetical', label: 'Alphabetical' },
    { value: 'system', label: 'AYUSH System' },
    { value: 'recent', label: 'Recently Added' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleReset = () => {
    const defaultFilters = {
      ayushSystem: 'all',
      confidenceThreshold: 60,
      matchingType: 'fuzzy',
      bidirectional: false,
      includeDescriptions: true,
      sortBy: 'confidence'
    };
    setLocalFilters(defaultFilters);
    onFiltersChange(defaultFilters);
    onReset();
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (localFilters?.ayushSystem !== 'all') count++;
    if (localFilters?.confidenceThreshold > 60) count++;
    if (localFilters?.matchingType !== 'fuzzy') count++;
    if (localFilters?.bidirectional) count++;
    if (!localFilters?.includeDescriptions) count++;
    if (localFilters?.sortBy !== 'confidence') count++;
    return count;
  };

  const activeCount = getActiveFilterCount();

  return (
    <div className={`bg-card rounded-lg border border-border medical-shadow-sm ${className}`}>
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={18} className="text-primary" />
          <span className="font-medium text-foreground">Search Filters</span>
          {activeCount > 0 && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              {activeCount} active
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            disabled={activeCount === 0}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>
      {/* Filter Content */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* AYUSH System */}
            <Select
              label="AYUSH System"
              options={ayushSystemOptions}
              value={localFilters?.ayushSystem}
              onChange={(value) => handleFilterChange('ayushSystem', value)}
            />

            {/* Confidence Threshold */}
            <Select
              label="Minimum Confidence"
              options={confidenceOptions}
              value={localFilters?.confidenceThreshold}
              onChange={(value) => handleFilterChange('confidenceThreshold', value)}
            />

            {/* Matching Type */}
            <Select
              label="Matching Type"
              options={matchingTypeOptions}
              value={localFilters?.matchingType}
              onChange={(value) => handleFilterChange('matchingType', value)}
            />

            {/* Sort By */}
            <Select
              label="Sort Results By"
              options={sortByOptions}
              value={localFilters?.sortBy}
              onChange={(value) => handleFilterChange('sortBy', value)}
            />
          </div>

          {/* Additional Options */}
          <div className="pt-4 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Checkbox
                label="Enable Bidirectional Search"
                description="Include ICD-11 to AYUSH reverse mappings"
                checked={localFilters?.bidirectional}
                onChange={(e) => handleFilterChange('bidirectional', e?.target?.checked)}
              />

              <Checkbox
                label="Include Detailed Descriptions"
                description="Show full medical descriptions in results"
                checked={localFilters?.includeDescriptions}
                onChange={(e) => handleFilterChange('includeDescriptions', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Filter Summary */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Current filters will affect search results and ranking
              </span>
              <div className="flex items-center space-x-2 text-accent">
                <Icon name="Info" size={14} />
                <span>AI-powered semantic matching enabled</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;