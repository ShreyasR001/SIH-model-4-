import React from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const PatientContextBar = ({ 
  patient = null, 
  onClearPatient = () => {}, 
  onSwitchPatient = () => {},
  className = "" 
}) => {
  if (!patient) return null;

  return (
    <div className={`sticky top-16 z-40 bg-muted border-b border-border px-6 py-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <Icon name="User" size={16} color="white" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground">
                {patient?.name || 'Unknown Patient'}
              </span>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span>ID: {patient?.id || 'N/A'}</span>
                <span>Age: {patient?.age || 'N/A'}</span>
                <span>Gender: {patient?.gender || 'N/A'}</span>
              </div>
            </div>
          </div>
          
          {patient?.lastVisit && (
            <div className="hidden sm:flex items-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Calendar" size={14} />
              <span>Last Visit: {patient?.lastVisit}</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onSwitchPatient}
            iconName="Users"
            iconPosition="left"
            className="hidden sm:flex"
          >
            Switch Patient
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearPatient}
            iconName="X"
            className="text-muted-foreground hover:text-foreground"
          />
        </div>
      </div>
      {/* Mobile Layout */}
      <div className="sm:hidden mt-2 flex justify-between items-center">
        {patient?.lastVisit && (
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Calendar" size={14} />
            <span>Last Visit: {patient?.lastVisit}</span>
          </div>
        )}
        
        <Button
          variant="ghost"
          size="xs"
          onClick={onSwitchPatient}
          iconName="Users"
          iconPosition="left"
        >
          Switch
        </Button>
      </div>
    </div>
  );
};

export default PatientContextBar;