import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MappingConfidenceIndicator from '../../../components/ui/MappingConfidenceIndicator';

const MappingHistoryTable = ({ 
  mappings = [], 
  onSort = () => {}, 
  sortField = '', 
  sortDirection = 'asc',
  onViewDetails = () => {},
  onReMap = () => {},
  onValidate = () => {}
}) => {
  const [selectedMappings, setSelectedMappings] = useState([]);

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedMappings(mappings?.map(m => m?.id));
    } else {
      setSelectedMappings([]);
    }
  };

  const handleSelectMapping = (mappingId, checked) => {
    if (checked) {
      setSelectedMappings([...selectedMappings, mappingId]);
    } else {
      setSelectedMappings(selectedMappings?.filter(id => id !== mappingId));
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSystemBadgeColor = (system) => {
    switch (system?.toLowerCase()) {
      case 'ayurveda':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'siddha':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'unani':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border medical-shadow-sm overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-border bg-muted/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <input
              type="checkbox"
              checked={selectedMappings?.length === mappings?.length && mappings?.length > 0}
              onChange={(e) => handleSelectAll(e?.target?.checked)}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
            />
            <span className="text-sm font-medium text-foreground">
              {selectedMappings?.length > 0 ? `${selectedMappings?.length} selected` : 'Select all'}
            </span>
          </div>
          
          {selectedMappings?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Download">
                Export Selected
              </Button>
              <Button variant="outline" size="sm" iconName="RefreshCw">
                Bulk Re-map
              </Button>
              <Button variant="outline" size="sm" iconName="CheckCircle">
                Bulk Validate
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="w-12 px-6 py-3">
                <input
                  type="checkbox"
                  checked={selectedMappings?.length === mappings?.length && mappings?.length > 0}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                />
              </th>
              
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => onSort('ayushTerm')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary medical-transition"
                >
                  <span>AYUSH Term</span>
                  <Icon name={getSortIcon('ayushTerm')} size={14} />
                </button>
              </th>
              
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => onSort('icdCode')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary medical-transition"
                >
                  <span>ICD-11 Code</span>
                  <Icon name={getSortIcon('icdCode')} size={14} />
                </button>
              </th>
              
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => onSort('confidence')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary medical-transition"
                >
                  <span>Confidence</span>
                  <Icon name={getSortIcon('confidence')} size={14} />
                </button>
              </th>
              
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => onSort('mappingDate')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary medical-transition"
                >
                  <span>Mapped Date</span>
                  <Icon name={getSortIcon('mappingDate')} size={14} />
                </button>
              </th>
              
              <th className="px-6 py-3 text-left">
                <span className="text-sm font-medium text-foreground">Patient</span>
              </th>
              
              <th className="px-6 py-3 text-left">
                <span className="text-sm font-medium text-foreground">Status</span>
              </th>
              
              <th className="px-6 py-3 text-right">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-border">
            {mappings?.map((mapping) => (
              <tr 
                key={mapping?.id}
                className={`hover:bg-muted/50 medical-transition ${
                  selectedMappings?.includes(mapping?.id) ? 'bg-primary/5' : ''
                }`}
              >
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedMappings?.includes(mapping?.id)}
                    onChange={(e) => handleSelectMapping(mapping?.id, e?.target?.checked)}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                  />
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm font-medium text-foreground">
                      {mapping?.ayushTerm}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getSystemBadgeColor(mapping?.system)}`}>
                        {mapping?.system}
                      </span>
                      {mapping?.language && mapping?.language !== 'English' && (
                        <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">
                          {mapping?.language}
                        </span>
                      )}
                    </div>
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm font-mono text-primary font-medium">
                      {mapping?.icdCode}
                    </span>
                    <span className="text-xs text-muted-foreground line-clamp-2">
                      {mapping?.icdDescription}
                    </span>
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <MappingConfidenceIndicator 
                    confidence={mapping?.confidence}
                    size="sm"
                    showLabel={true}
                  />
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-foreground">
                      {formatDate(mapping?.mappingDate)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      by {mapping?.mappedBy}
                    </span>
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  {mapping?.patient ? (
                    <div className="flex flex-col space-y-1">
                      <span className="text-sm font-medium text-foreground">
                        {mapping?.patient?.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ID: {mapping?.patient?.id}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">No patient</span>
                  )}
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    {mapping?.validated ? (
                      <div className="flex items-center space-x-1 text-success">
                        <Icon name="CheckCircle" size={14} />
                        <span className="text-xs font-medium">Validated</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-warning">
                        <Icon name="Clock" size={14} />
                        <span className="text-xs font-medium">Pending</span>
                      </div>
                    )}
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewDetails(mapping)}
                      iconName="Eye"
                      className="text-muted-foreground hover:text-foreground"
                    />
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onReMap(mapping)}
                      iconName="RefreshCw"
                      className="text-muted-foreground hover:text-primary"
                    />
                    
                    {!mapping?.validated && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onValidate(mapping)}
                        iconName="CheckCircle"
                        className="text-muted-foreground hover:text-success"
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {mappings?.length === 0 && (
        <div className="px-6 py-12 text-center">
          <Icon name="History" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No mapping history found</h3>
          <p className="text-sm text-muted-foreground">
            Start mapping AYUSH terms to build your history
          </p>
        </div>
      )}
    </div>
  );
};

export default MappingHistoryTable;