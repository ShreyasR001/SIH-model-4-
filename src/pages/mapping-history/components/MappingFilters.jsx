import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const MappingFilters = ({ 
  onFilterChange = () => {},
  onClearFilters = () => {},
  activeFilters = {},
  resultCount = 0
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    searchTerm: '',
    dateRange: { start: '', end: '' },
    ayushSystem: '',
    confidenceRange: { min: 0, max: 100 },
    validationStatus: '',
    mappedBy: '',
    ...activeFilters
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDateRangeChange = (type, value) => {
    const newDateRange = { ...filters?.dateRange, [type]: value };
    handleFilterChange('dateRange', newDateRange);
  };

  const handleConfidenceRangeChange = (type, value) => {
    const newConfidenceRange = { ...filters?.confidenceRange, [type]: parseInt(value) };
    handleFilterChange('confidenceRange', newConfidenceRange);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      searchTerm: '',
      dateRange: { start: '', end: '' },
      ayushSystem: '',
      confidenceRange: { min: 0, max: 100 },
      validationStatus: '',
      mappedBy: ''
    };
    setFilters(clearedFilters);
    onClearFilters();
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.searchTerm) count++;
    if (filters?.dateRange?.start || filters?.dateRange?.end) count++;
    if (filters?.ayushSystem) count++;
    if (filters?.confidenceRange?.min > 0 || filters?.confidenceRange?.max < 100) count++;
    if (filters?.validationStatus) count++;
    if (filters?.mappedBy) count++;
    return count;
  };

  const ayushSystems = [
    { value: '', label: 'All Systems' },
    { value: 'ayurveda', label: 'Ayurveda' },
    { value: 'siddha', label: 'Siddha' },
    { value: 'unani', label: 'Unani' }
  ];

  const validationStatuses = [
    { value: '', label: 'All Statuses' },
    { value: 'validated', label: 'Validated' },
    { value: 'pending', label: 'Pending Validation' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border medical-shadow-sm">
      {/* Filter Header */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={20} className="text-muted-foreground" />
              <h3 className="text-lg font-semibold text-foreground">Filters</h3>
              {getActiveFilterCount() > 0 && (
                <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full font-medium">
                  {getActiveFilterCount()}
                </span>
              )}
            </div>
            
            <div className="text-sm text-muted-foreground">
              {resultCount} results found
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {getActiveFilterCount() > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                iconName="X"
                iconPosition="left"
              >
                Clear All
              </Button>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            >
              {isExpanded ? 'Less' : 'More'} Filters
            </Button>
          </div>
        </div>
      </div>
      {/* Quick Filters */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            type="search"
            placeholder="Search terms, codes, or descriptions..."
            value={filters?.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e?.target?.value)}
            className="col-span-1 md:col-span-2"
          />
          
          <div>
            <select
              value={filters?.ayushSystem}
              onChange={(e) => handleFilterChange('ayushSystem', e?.target?.value)}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {ayushSystems?.map(system => (
                <option key={system?.value} value={system?.value}>
                  {system?.label}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <select
              value={filters?.validationStatus}
              onChange={(e) => handleFilterChange('validationStatus', e?.target?.value)}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {validationStatuses?.map(status => (
                <option key={status?.value} value={status?.value}>
                  {status?.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {/* Advanced Filters */}
      {isExpanded && (
        <div className="px-6 py-4 border-t border-border bg-muted/20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Date Range */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Date Range</label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="date"
                  placeholder="Start date"
                  value={filters?.dateRange?.start}
                  onChange={(e) => handleDateRangeChange('start', e?.target?.value)}
                />
                <Input
                  type="date"
                  placeholder="End date"
                  value={filters?.dateRange?.end}
                  onChange={(e) => handleDateRangeChange('end', e?.target?.value)}
                />
              </div>
            </div>

            {/* Confidence Range */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Confidence Range ({filters?.confidenceRange?.min}% - {filters?.confidenceRange?.max}%)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  placeholder="Min %"
                  min="0"
                  max="100"
                  value={filters?.confidenceRange?.min}
                  onChange={(e) => handleConfidenceRangeChange('min', e?.target?.value)}
                />
                <Input
                  type="number"
                  placeholder="Max %"
                  min="0"
                  max="100"
                  value={filters?.confidenceRange?.max}
                  onChange={(e) => handleConfidenceRangeChange('max', e?.target?.value)}
                />
              </div>
            </div>

            {/* Mapped By */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Mapped By</label>
              <Input
                type="text"
                placeholder="Healthcare provider name..."
                value={filters?.mappedBy}
                onChange={(e) => handleFilterChange('mappedBy', e?.target?.value)}
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              Use filters to refine your mapping history search
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Download">
                Export Filtered
              </Button>
              <Button variant="outline" size="sm" iconName="Save">
                Save Filter Set
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MappingFilters;