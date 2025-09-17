import React from 'react';
import Button from './Button';

const QuickActionToolbar = ({ 
  actions = [], 
  context = 'default',
  isVisible = true,
  className = "" 
}) => {
  if (!isVisible || actions?.length === 0) return null;

  const getContextStyles = (context) => {
    switch (context) {
      case 'patient':
        return 'bg-accent/5 border-accent/20';
      case 'search':
        return 'bg-primary/5 border-primary/20';
      case 'mapping':
        return 'bg-success/5 border-success/20';
      default:
        return 'bg-muted border-border';
    }
  };

  return (
    <div className={`flex items-center space-x-2 p-3 rounded-lg border ${getContextStyles(context)} ${className}`}>
      <div className="flex items-center space-x-2 flex-wrap">
        {actions?.map((action, index) => (
          <Button
            key={index}
            variant={action?.variant || 'outline'}
            size={action?.size || 'sm'}
            onClick={action?.onClick}
            disabled={action?.disabled}
            loading={action?.loading}
            iconName={action?.icon}
            iconPosition={action?.iconPosition || 'left'}
            className={action?.className}
          >
            {action?.label}
          </Button>
        ))}
      </div>
      {actions?.length > 3 && (
        <div className="hidden sm:block w-px h-6 bg-border mx-2" />
      )}
    </div>
  );
};

export default QuickActionToolbar;