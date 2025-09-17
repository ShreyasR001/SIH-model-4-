import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const PatientFilterPanel = ({ 
  onFiltersChange = () => {}, 
  totalResults = 0,
  isVisible = false,
  onToggle = () => {}
}) => {
  const [filters, setFilters] = useState({
    dateRange: {
      startDate: '',
      endDate: ''
    },
    ayushSystems: {
      ayurveda: false,
      siddha: false,
      unani: false
    },
    diagnosisStatus: {
      active: false,
      completed: false,
      pending: false
    },
    ageRange: {
      min: '',
      max: ''
    },
    gender: {
      male: false,
      female: false,
      other: false
    }
  });

  const handleFilterChange = (category, key, value) => {
    const newFilters = {
      ...filters,
      [category]: {
        ...filters?.[category],
        [key]: value
      }
    };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleDateChange = (field, value) => {
    const newFilters = {
      ...filters,
      dateRange: {
        ...filters?.dateRange,
        [field]: value
      }
    };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      dateRange: { startDate: '', endDate: '' },
      ayushSystems: { ayurveda: false, siddha: false, unani: false },
      diagnosisStatus: { active: false, completed: false, pending: false },
      ageRange: { min: '', max: '' },
      gender: { male: false, female: false, other: false }
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    
    // Check date range
    if (filters?.dateRange?.startDate || filters?.dateRange?.endDate) count++;
    
    // Check AYUSH systems
    if (Object.values(filters?.ayushSystems)?.some(Boolean)) count++;
    
    // Check diagnosis status
    if (Object.values(filters?.diagnosisStatus)?.some(Boolean)) count++;
    
    // Check age range
    if (filters?.ageRange?.min || filters?.ageRange?.max) count++;
    
    // Check gender
    if (Object.values(filters?.gender)?.some(Boolean)) count++;
    
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  if (!isVisible) {
    return (
      <div className="bg-card rounded-lg border border-border p-4 medical-shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Filter" size={20} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Advanced Filters</span>
            {activeFilterCount > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <span className="text-sm text-muted-foreground">
              {totalResults} results
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              iconName="ChevronDown"
            >
              Show Filters
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border medical-shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Filter" size={20} className="text-primary" />
            <span className="text-lg font-semibold text-foreground">Advanced Filters</span>
            {activeFilterCount > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {activeFilterCount} active
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {totalResults} results
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              disabled={activeFilterCount === 0}
            >
              Clear All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              iconName="ChevronUp"
            />
          </div>
        </div>
      </div>
      {/* Filter Content */}
      <div className="p-6 space-y-6">
        {/* Date Range */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Registration Date</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              type="date"
              label="From"
              value={filters?.dateRange?.startDate}
              onChange={(e) => handleDateChange('startDate', e?.target?.value)}
            />
            <Input
              type="date"
              label="To"
              value={filters?.dateRange?.endDate}
              onChange={(e) => handleDateChange('endDate', e?.target?.value)}
            />
          </div>
        </div>

        {/* AYUSH Systems */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">AYUSH Systems</h4>
          <div className="space-y-2">
            <Checkbox
              label="Ayurveda"
              checked={filters?.ayushSystems?.ayurveda}
              onChange={(e) => handleFilterChange('ayushSystems', 'ayurveda', e?.target?.checked)}
            />
            <Checkbox
              label="Siddha"
              checked={filters?.ayushSystems?.siddha}
              onChange={(e) => handleFilterChange('ayushSystems', 'siddha', e?.target?.checked)}
            />
            <Checkbox
              label="Unani"
              checked={filters?.ayushSystems?.unani}
              onChange={(e) => handleFilterChange('ayushSystems', 'unani', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Diagnosis Status */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Diagnosis Status</h4>
          <div className="space-y-2">
            <Checkbox
              label="Active Treatment"
              checked={filters?.diagnosisStatus?.active}
              onChange={(e) => handleFilterChange('diagnosisStatus', 'active', e?.target?.checked)}
            />
            <Checkbox
              label="Treatment Completed"
              checked={filters?.diagnosisStatus?.completed}
              onChange={(e) => handleFilterChange('diagnosisStatus', 'completed', e?.target?.checked)}
            />
            <Checkbox
              label="Pending Review"
              checked={filters?.diagnosisStatus?.pending}
              onChange={(e) => handleFilterChange('diagnosisStatus', 'pending', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Age Range */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Age Range</h4>
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="number"
              label="Min Age"
              placeholder="0"
              value={filters?.ageRange?.min}
              onChange={(e) => handleFilterChange('ageRange', 'min', e?.target?.value)}
            />
            <Input
              type="number"
              label="Max Age"
              placeholder="100"
              value={filters?.ageRange?.max}
              onChange={(e) => handleFilterChange('ageRange', 'max', e?.target?.value)}
            />
          </div>
        </div>

        {/* Gender */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Gender</h4>
          <div className="space-y-2">
            <Checkbox
              label="Male"
              checked={filters?.gender?.male}
              onChange={(e) => handleFilterChange('gender', 'male', e?.target?.checked)}
            />
            <Checkbox
              label="Female"
              checked={filters?.gender?.female}
              onChange={(e) => handleFilterChange('gender', 'female', e?.target?.checked)}
            />
            <Checkbox
              label="Other"
              checked={filters?.gender?.other}
              onChange={(e) => handleFilterChange('gender', 'other', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientFilterPanel;