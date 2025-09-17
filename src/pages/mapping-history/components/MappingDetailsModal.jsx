import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MappingConfidenceIndicator from '../../../components/ui/MappingConfidenceIndicator';

const MappingDetailsModal = ({ 
  mapping = null, 
  isOpen = false, 
  onClose = () => {},
  onReMap = () => {},
  onValidate = () => {},
  onExport = () => {}
}) => {
  const [activeTab, setActiveTab] = useState('details');

  if (!isOpen || !mapping) return null;

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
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

  const tabs = [
    { id: 'details', label: 'Mapping Details', icon: 'Info' },
    { id: 'semantic', label: 'Semantic Analysis', icon: 'Brain' },
    { id: 'alternatives', label: 'Alternative Suggestions', icon: 'List' },
    { id: 'history', label: 'Validation History', icon: 'History' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-lg border border-border medical-shadow-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Database" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Mapping Details</h2>
              <p className="text-sm text-muted-foreground">
                ID: {mapping?.id} • Mapped on {formatDate(mapping?.mappingDate)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={onExport} iconName="Download">
              Export
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose} iconName="X" />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-border">
          <nav className="flex space-x-8 px-6">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 py-4 text-sm font-medium border-b-2 medical-transition ${
                  activeTab === tab?.id
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === 'details' && (
            <div className="space-y-6">
              {/* Primary Mapping Info */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">AYUSH Term</label>
                    <div className="mt-1 p-3 bg-muted rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-foreground">{mapping?.ayushTerm}</span>
                        <span className={`text-xs px-2 py-1 rounded-full border ${getSystemBadgeColor(mapping?.system)}`}>
                          {mapping?.system}
                        </span>
                      </div>
                      {mapping?.language && mapping?.language !== 'English' && (
                        <div className="mt-2">
                          <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">
                            {mapping?.language}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground">AYUSH Description</label>
                    <div className="mt-1 p-3 bg-muted rounded-lg">
                      <p className="text-sm text-foreground">
                        {mapping?.ayushDescription || "Traditional medicine term used in clinical practice for describing specific conditions and symptoms according to AYUSH principles."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">ICD-11 Mapping</label>
                    <div className="mt-1 p-3 bg-muted rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg font-mono font-medium text-primary">{mapping?.icdCode}</span>
                        <MappingConfidenceIndicator 
                          confidence={mapping?.confidence}
                          size="sm"
                          showLabel={true}
                        />
                      </div>
                      <p className="text-sm text-foreground">{mapping?.icdDescription}</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Mapping Context</label>
                    <div className="mt-1 p-3 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Mapped by:</span>
                        <span className="text-foreground font-medium">{mapping?.mappedBy}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Validation Status:</span>
                        <div className="flex items-center space-x-1">
                          {mapping?.validated ? (
                            <>
                              <Icon name="CheckCircle" size={14} className="text-success" />
                              <span className="text-success font-medium">Validated</span>
                            </>
                          ) : (
                            <>
                              <Icon name="Clock" size={14} className="text-warning" />
                              <span className="text-warning font-medium">Pending</span>
                            </>
                          )}
                        </div>
                      </div>
                      {mapping?.patient && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Patient:</span>
                          <span className="text-foreground font-medium">
                            {mapping?.patient?.name} (ID: {mapping?.patient?.id})
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'semantic' && (
            <div className="space-y-6">
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-foreground mb-3">Semantic Similarity Analysis</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Term Similarity Score</span>
                    <span className="text-sm font-medium text-foreground">{mapping?.confidence}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Contextual Relevance</span>
                    <span className="text-sm font-medium text-foreground">92.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Clinical Alignment</span>
                    <span className="text-sm font-medium text-foreground">88.7%</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-3">Key Matching Concepts</h4>
                <div className="flex flex-wrap gap-2">
                  {['symptom pattern', 'clinical manifestation', 'diagnostic criteria', 'treatment approach']?.map((concept) => (
                    <span key={concept} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'alternatives' && (
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-foreground">Alternative ICD-11 Suggestions</h4>
              <div className="space-y-3">
                {[
                  { code: 'MG30.1', description: 'Related digestive system disorder', confidence: 82 },
                  { code: 'MG30.3', description: 'Alternative gastrointestinal condition', confidence: 76 },
                  { code: 'MG31.0', description: 'Secondary diagnostic consideration', confidence: 71 }
                ]?.map((alt, index) => (
                  <div key={index} className="p-3 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-mono text-sm font-medium text-primary">{alt?.code}</span>
                          <MappingConfidenceIndicator 
                            confidence={alt?.confidence}
                            size="sm"
                            showLabel={true}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground">{alt?.description}</p>
                      </div>
                      <Button variant="ghost" size="sm" iconName="ArrowRight" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-foreground">Validation History</h4>
              <div className="space-y-3">
                {[
                  {
                    action: 'Mapping Created',
                    user: 'Dr. Sarah Johnson',
                    date: '2025-01-15 09:30:00',
                    status: 'created'
                  },
                  {
                    action: 'Confidence Score Updated',
                    user: 'System AI',
                    date: '2025-01-15 09:31:00',
                    status: 'updated'
                  },
                  {
                    action: 'Pending Validation',
                    user: 'Dr. Michael Chen',
                    date: '2025-01-16 14:20:00',
                    status: 'pending'
                  }
                ]?.map((entry, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      entry?.status === 'created' ? 'bg-success/10 text-success' :
                      entry?.status === 'updated'? 'bg-primary/10 text-primary' : 'bg-warning/10 text-warning'
                    }`}>
                      <Icon name={
                        entry?.status === 'created' ? 'Plus' :
                        entry?.status === 'updated'? 'RefreshCw' : 'Clock'
                      } size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{entry?.action}</p>
                      <p className="text-xs text-muted-foreground">
                        by {entry?.user} • {formatDate(entry?.date)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-muted/20">
          <div className="text-sm text-muted-foreground">
            Last updated: {formatDate(mapping?.mappingDate)}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => onReMap(mapping)} iconName="RefreshCw">
              Re-map Term
            </Button>
            {!mapping?.validated && (
              <Button variant="default" onClick={() => onValidate(mapping)} iconName="CheckCircle">
                Validate Mapping
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MappingDetailsModal;