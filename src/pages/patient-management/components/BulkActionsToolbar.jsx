import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const BulkActionsToolbar = ({ 
  selectedPatients = [], 
  totalPatients = 0,
  onSelectAll = () => {},
  onDeselectAll = () => {},
  onBulkExport = () => {},
  onBulkDelete = () => {},
  isVisible = false 
}) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await onBulkExport(selectedPatients);
    } finally {
      setIsExporting(false);
    }
  };

  const isAllSelected = selectedPatients?.length === totalPatients && totalPatients > 0;
  const isPartiallySelected = selectedPatients?.length > 0 && selectedPatients?.length < totalPatients;

  if (!isVisible || totalPatients === 0) return null;

  return (
    <div className="bg-card rounded-lg border border-border p-4 medical-shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Checkbox
            checked={isAllSelected}
            indeterminate={isPartiallySelected}
            onChange={(e) => {
              if (e?.target?.checked) {
                onSelectAll();
              } else {
                onDeselectAll();
              }
            }}
            label={
              selectedPatients?.length > 0 
                ? `${selectedPatients?.length} of ${totalPatients} selected`
                : `Select all ${totalPatients} patients`
            }
          />
        </div>

        {selectedPatients?.length > 0 && (
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              loading={isExporting}
              iconName="Download"
              iconPosition="left"
            >
              Export ({selectedPatients?.length})
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBulkDelete(selectedPatients)}
              iconName="Trash2"
              iconPosition="left"
              className="text-error hover:text-error"
            >
              Delete ({selectedPatients?.length})
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onDeselectAll}
              iconName="X"
            >
              Clear Selection
            </Button>
          </div>
        )}
      </div>
      {selectedPatients?.length > 0 && (
        <div className="mt-4 p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Info" size={16} />
            <span>
              Bulk actions will be applied to {selectedPatients?.length} selected patient{selectedPatients?.length !== 1 ? 's' : ''}. 
              This action cannot be undone.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkActionsToolbar;