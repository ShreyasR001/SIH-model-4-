import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RegistrationActions = ({ 
  onSave, 
  onSaveAndContinue, 
  onCancel,
  onReset,
  isLoading = false,
  hasUnsavedChanges = false,
  className = "" 
}) => {
  return (
    <div className={`bg-card rounded-lg border border-border p-6 medical-shadow-sm ${className}`}>
      <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Info" size={16} />
          <span>All required fields must be completed before registration</span>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onCancel}
            disabled={isLoading}
            iconName="X"
            iconPosition="left"
          >
            Cancel
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            disabled={isLoading}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset Form
          </Button>
          
          <Button
            variant="secondary"
            size="sm"
            onClick={onSave}
            loading={isLoading}
            iconName="Save"
            iconPosition="left"
          >
            Save Draft
          </Button>
          
          <Button
            variant="default"
            size="default"
            onClick={onSaveAndContinue}
            loading={isLoading}
            iconName="UserPlus"
            iconPosition="left"
          >
            Register Patient
          </Button>
        </div>
      </div>
      
      {hasUnsavedChanges && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2 text-sm text-warning">
            <Icon name="AlertTriangle" size={16} />
            <span>You have unsaved changes. Please save your progress.</span>
          </div>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <span>Auto-save: Enabled</span>
            <span>Last saved: Just now</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={12} />
            <span>HIPAA Compliant • Data Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationActions;