import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatusPanel = ({ 
  systemHealth = 'good',
  lastUpdate = new Date(),
  mappingDatabase = { total: 0, lastSync: new Date() },
  className = "" 
}) => {
  const getHealthStatus = (health) => {
    switch (health) {
      case 'excellent':
        return {
          color: 'text-success',
          bg: 'bg-success/10',
          icon: 'CheckCircle',
          label: 'Excellent'
        };
      case 'good':
        return {
          color: 'text-primary',
          bg: 'bg-primary/10',
          icon: 'CheckCircle',
          label: 'Good'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bg: 'bg-warning/10',
          icon: 'AlertCircle',
          label: 'Warning'
        };
      case 'error':
        return {
          color: 'text-error',
          bg: 'bg-error/10',
          icon: 'XCircle',
          label: 'Error'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted',
          icon: 'HelpCircle',
          label: 'Unknown'
        };
    }
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })?.format(new Date(date));
  };

  const status = getHealthStatus(systemHealth);

  return (
    <div className={`bg-card border rounded-lg medical-shadow-sm ${className}`}>
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">System Status</h3>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${status?.bg}`}>
            <Icon name={status?.icon} size={16} className={status?.color} />
            <span className={`text-sm font-medium ${status?.color}`}>
              {status?.label}
            </span>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Icon name="Database" size={16} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Mapping Database</p>
              <p className="text-xs text-muted-foreground">
                {mappingDatabase?.total?.toLocaleString()} terms available
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Last sync</p>
            <p className="text-xs font-medium text-foreground">
              {formatDate(mappingDatabase?.lastSync)}
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Icon name="RefreshCw" size={16} className="text-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">System Update</p>
              <p className="text-xs text-muted-foreground">All services running</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Last update</p>
            <p className="text-xs font-medium text-foreground">
              {formatDate(lastUpdate)}
            </p>
          </div>
        </div>
        
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>API Response Time</span>
            <span className="text-success font-medium">&lt; 200ms</span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
            <span>Database Connection</span>
            <span className="text-success font-medium">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemStatusPanel;