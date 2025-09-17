import React from 'react';
import Icon from '../AppIcon';

const MappingConfidenceIndicator = ({ 
  confidence = 0, 
  size = 'default',
  showLabel = true,
  showIcon = true,
  className = "" 
}) => {
  const getConfidenceLevel = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  const getConfidenceColor = (level) => {
    switch (level) {
      case 'high':
        return 'text-success bg-success/10 border-success/20';
      case 'medium':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'low':
        return 'text-error bg-error/10 border-error/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getProgressBarColor = (level) => {
    switch (level) {
      case 'high':
        return 'confidence-gradient-high';
      case 'medium':
        return 'confidence-gradient-medium';
      case 'low':
        return 'confidence-gradient-low';
      default:
        return 'bg-muted';
    }
  };

  const getIconName = (level) => {
    switch (level) {
      case 'high':
        return 'CheckCircle';
      case 'medium':
        return 'AlertCircle';
      case 'low':
        return 'XCircle';
      default:
        return 'HelpCircle';
    }
  };

  const getSizeClasses = (size) => {
    switch (size) {
      case 'sm':
        return {
          container: 'text-xs',
          progress: 'h-1.5',
          icon: 12,
          width: 'w-16'
        };
      case 'lg':
        return {
          container: 'text-sm',
          progress: 'h-3',
          icon: 20,
          width: 'w-24'
        };
      default:
        return {
          container: 'text-sm',
          progress: 'h-2',
          icon: 16,
          width: 'w-20'
        };
    }
  };

  const level = getConfidenceLevel(confidence);
  const colorClasses = getConfidenceColor(level);
  const progressColor = getProgressBarColor(level);
  const iconName = getIconName(level);
  const sizeClasses = getSizeClasses(size);

  return (
    <div className={`flex items-center space-x-2 ${sizeClasses?.container} ${className}`}>
      {showIcon && (
        <Icon 
          name={iconName} 
          size={sizeClasses?.icon} 
          className={colorClasses?.split(' ')?.[0]} 
        />
      )}
      <div className="flex flex-col space-y-1">
        <div className="flex items-center space-x-2">
          <div className={`${sizeClasses?.width} bg-muted rounded-full overflow-hidden ${sizeClasses?.progress}`}>
            <div 
              className={`h-full ${progressColor} medical-transition`}
              style={{ width: `${Math.min(confidence, 100)}%` }}
            />
          </div>
          
          {showLabel && (
            <span className={`font-medium ${colorClasses?.split(' ')?.[0]}`}>
              {confidence}%
            </span>
          )}
        </div>
        
        {showLabel && size !== 'sm' && (
          <span className={`text-xs capitalize ${colorClasses?.split(' ')?.[0]}`}>
            {level} confidence
          </span>
        )}
      </div>
    </div>
  );
};

export default MappingConfidenceIndicator;