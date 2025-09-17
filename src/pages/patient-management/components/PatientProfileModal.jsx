import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MappingConfidenceIndicator from '../../../components/ui/MappingConfidenceIndicator';

const PatientProfileModal = ({ 
  patient = null, 
  isOpen = false, 
  onClose = () => {},
  onAddDiagnosis = () => {},
  onViewHistory = () => {}
}) => {
  if (!isOpen || !patient) return null;

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString)?.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-lg border border-border medical-shadow-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Icon name="User" size={24} color="white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{patient?.name}</h2>
              <p className="text-sm text-muted-foreground">
                Patient ID: {patient?.id} • {patient?.age} years, {patient?.gender}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddDiagnosis(patient)}
              iconName="Plus"
              iconPosition="left"
            >
              Add Diagnosis
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
            />
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="p-6 space-y-6">
            {/* Patient Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Patient Information</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Icon name="Calendar" size={16} className="text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Registration Date:</span>
                      <p className="text-sm font-medium text-foreground">
                        {formatDate(patient?.registrationDate)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Icon name="Phone" size={16} className="text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Contact:</span>
                      <p className="text-sm font-medium text-foreground">
                        {patient?.contact || 'Not provided'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Icon name="MapPin" size={16} className="text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Address:</span>
                      <p className="text-sm font-medium text-foreground">
                        {patient?.address || 'Not provided'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Medical Summary</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Icon name="Activity" size={16} className="text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Last Visit:</span>
                      <p className="text-sm font-medium text-foreground">
                        {formatDate(patient?.lastVisit)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Icon name="Stethoscope" size={16} className="text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Primary System:</span>
                      <p className="text-sm font-medium text-foreground">
                        {patient?.ayushSystem}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Icon name="FileText" size={16} className="text-muted-foreground" />
                    <div>
                      <span className="text-sm text-muted-foreground">Total Diagnoses:</span>
                      <p className="text-sm font-medium text-foreground">
                        {patient?.diagnosisHistory?.length || 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Diagnosis */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Current Diagnosis</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewHistory(patient)}
                  iconName="History"
                  iconPosition="left"
                >
                  View Full History
                </Button>
              </div>
              
              <div className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-foreground">{patient?.recentDiagnosis}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {patient?.ayushSystem} • {formatDateTime(patient?.lastVisit)}
                    </p>
                  </div>
                  
                  {patient?.mappingConfidence && (
                    <MappingConfidenceIndicator 
                      confidence={patient?.mappingConfidence}
                      size="sm"
                    />
                  )}
                </div>
                
                {patient?.icdMapping && (
                  <div className="flex items-center space-x-2 mt-3 p-3 bg-card rounded border border-border">
                    <Icon name="ArrowRight" size={16} className="text-muted-foreground" />
                    <span className="font-mono text-sm text-primary">
                      {patient?.icdMapping?.code}
                    </span>
                    <span className="text-sm text-foreground">
                      {patient?.icdMapping?.title}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Diagnosis History */}
            {patient?.diagnosisHistory && patient?.diagnosisHistory?.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Recent History</h3>
                
                <div className="space-y-3">
                  {patient?.diagnosisHistory?.slice(0, 3)?.map((diagnosis, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 bg-muted/20 rounded-lg">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{diagnosis?.condition}</p>
                        <p className="text-xs text-muted-foreground">
                          {diagnosis?.system} • {formatDate(diagnosis?.date)}
                        </p>
                      </div>
                      {diagnosis?.confidence && (
                        <MappingConfidenceIndicator 
                          confidence={diagnosis?.confidence}
                          size="sm"
                          showLabel={false}
                        />
                      )}
                    </div>
                  ))}
                  
                  {patient?.diagnosisHistory?.length > 3 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewHistory(patient)}
                      className="w-full"
                    >
                      View {patient?.diagnosisHistory?.length - 3} more diagnoses
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link to="/diagnosis-entry" state={{ patient }}>
                  <Button variant="outline" fullWidth iconName="Plus" iconPosition="left">
                    New Diagnosis
                  </Button>
                </Link>
                
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => onViewHistory(patient)}
                  iconName="History"
                  iconPosition="left"
                >
                  View History
                </Button>
                
                <Link to="/ayush-term-search" state={{ patient }}>
                  <Button variant="outline" fullWidth iconName="Search" iconPosition="left">
                    Search Terms
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfileModal;