import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MappingConfidenceIndicator from '../../../components/ui/MappingConfidenceIndicator';

const DiagnosisConfirmationModal = ({ 
  isOpen, 
  onClose, 
  diagnosisData, 
  selectedMapping, 
  patientData,
  onConfirm,
  className = "" 
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsSubmitting(true);
    try {
      await onConfirm({
        ...diagnosisData,
        icdMapping: selectedMapping,
        patient: patientData,
        timestamp: new Date()?.toISOString(),
        entryId: `DE-${Date.now()}`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'mild': return 'text-success bg-success/10';
      case 'moderate': return 'text-warning bg-warning/10';
      case 'severe': return 'text-error bg-error/10';
      case 'critical': return 'text-destructive bg-destructive/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className={`bg-card border border-border rounded-lg medical-shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto ${className}`}>
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="FileCheck" size={20} className="text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Confirm Diagnosis Entry</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        <div className="p-6 space-y-6">
          {/* Patient Information */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
              <Icon name="User" size={16} />
              <span>Patient Information</span>
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Name:</span>
                <span className="ml-2 font-medium text-foreground">{patientData?.name || 'N/A'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">ID:</span>
                <span className="ml-2 font-mono text-foreground">{patientData?.id || 'N/A'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Age:</span>
                <span className="ml-2 text-foreground">{patientData?.age || 'N/A'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Gender:</span>
                <span className="ml-2 text-foreground">{patientData?.gender || 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Diagnosis Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center space-x-2">
              <Icon name="FileText" size={16} />
              <span>Diagnosis Details</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">AYUSH System</label>
                <div className="px-3 py-2 bg-input border border-border rounded-lg">
                  <span className="text-sm font-medium text-foreground capitalize">
                    {diagnosisData?.ayushSystem || 'N/A'}
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Diagnosis Date</label>
                <div className="px-3 py-2 bg-input border border-border rounded-lg">
                  <span className="text-sm text-foreground">
                    {diagnosisData?.diagnosisDate || 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">AYUSH Diagnosis Term</label>
              <div className="px-3 py-2 bg-input border border-border rounded-lg">
                <span className="text-sm font-medium text-foreground">
                  {diagnosisData?.diagnosisTerm || 'N/A'}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Severity</label>
              <div className="px-3 py-2 bg-input border border-border rounded-lg">
                <span className={`text-sm font-medium px-2 py-1 rounded-full capitalize ${getSeverityColor(diagnosisData?.severity)}`}>
                  {diagnosisData?.severity || 'N/A'}
                </span>
              </div>
            </div>

            {diagnosisData?.clinicalNotes && (
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Clinical Notes</label>
                <div className="px-3 py-2 bg-input border border-border rounded-lg">
                  <p className="text-sm text-foreground whitespace-pre-wrap">
                    {diagnosisData?.clinicalNotes}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ICD-11 Mapping */}
          {selectedMapping && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center space-x-2">
                <Icon name="ArrowRight" size={16} />
                <span>ICD-11 Mapping</span>
              </h3>
              
              <div className="border border-primary/20 bg-primary/5 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-mono text-sm font-semibold text-primary">
                        {selectedMapping?.icdCode}
                      </span>
                      <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">
                        {selectedMapping?.category}
                      </span>
                    </div>
                    <h4 className="font-semibold text-foreground">
                      {selectedMapping?.title}
                    </h4>
                  </div>
                  
                  <MappingConfidenceIndicator 
                    confidence={selectedMapping?.confidence}
                    size="sm"
                    showLabel={true}
                  />
                </div>

                <p className="text-sm text-muted-foreground mb-3">
                  {selectedMapping?.description?.split('\n')?.[0]}
                </p>

                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Target" size={12} />
                    <span>Similarity: {selectedMapping?.similarity}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Brain" size={12} />
                    <span>AI-Powered Match</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Audit Information */}
          <div className="bg-muted/30 rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Shield" size={16} />
              <span>Audit Trail</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Entry Date:</span>
                <span className="ml-2 text-foreground">{new Date()?.toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Entry Time:</span>
                <span className="ml-2 text-foreground">{new Date()?.toLocaleTimeString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Provider:</span>
                <span className="ml-2 text-foreground">Dr. Smith</span>
              </div>
              <div>
                <span className="text-muted-foreground">System:</span>
                <span className="ml-2 text-foreground">AYUSH-ICD Mapper v1.0</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Info" size={16} />
            <span>This entry will be permanently recorded in the patient's medical history</span>
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleConfirm}
              loading={isSubmitting}
              iconName="Check"
              iconPosition="left"
            >
              Confirm & Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisConfirmationModal;