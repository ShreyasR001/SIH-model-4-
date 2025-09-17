import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BidirectionalToggle = ({ 
  isBidirectional = false,
  onToggle = () => {},
  disabled = false,
  className = "" 
}) => {
  const handleToggle = () => {
    if (!disabled) {
      onToggle(!isBidirectional);
    }
  };

  return (
    <div className={`bg-card rounded-lg border border-border medical-shadow-sm p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center medical-transition ${
            isBidirectional 
              ? 'bg-success/10 text-success' :'bg-muted text-muted-foreground'
          }`}>
            <Icon name="ArrowLeftRight" size={20} />
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-foreground">
              Bidirectional Search
            </h3>
            <p className="text-xs text-muted-foreground">
              {isBidirectional 
                ? 'Search both AYUSH → ICD-11 and ICD-11 → AYUSH' :'Search AYUSH → ICD-11 mappings only'
              }
            </p>
          </div>
        </div>

        <Button
          variant={isBidirectional ? "default" : "outline"}
          size="sm"
          onClick={handleToggle}
          disabled={disabled}
          iconName={isBidirectional ? "ToggleRight" : "ToggleLeft"}
          iconPosition="left"
        >
          {isBidirectional ? 'Enabled' : 'Disabled'}
        </Button>
      </div>

      {/* Feature Description */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="flex items-start space-x-2">
            <Icon name="ArrowRight" size={14} className="text-accent mt-0.5" />
            <div>
              <span className="font-medium text-foreground">AYUSH → ICD-11</span>
              <p className="text-muted-foreground mt-1">
                Find ICD-11 codes for traditional medicine terms
              </p>
            </div>
          </div>
          
          <div className={`flex items-start space-x-2 ${
            isBidirectional ? 'opacity-100' : 'opacity-50'
          } medical-transition`}>
            <Icon name="ArrowLeft" size={14} className="text-primary mt-0.5" />
            <div>
              <span className="font-medium text-foreground">ICD-11 → AYUSH</span>
              <p className="text-muted-foreground mt-1">
                Find traditional medicine equivalents for ICD codes
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      {isBidirectional && (
        <div className="mt-4 p-3 bg-success/5 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Lightbulb" size={14} className="text-success" />
            <span className="text-xs font-medium text-success">Enhanced Search Benefits</span>
          </div>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Comprehensive mapping coverage in both directions</li>
            <li>• Better context understanding for complex terms</li>
            <li>• Improved accuracy through cross-validation</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default BidirectionalToggle;