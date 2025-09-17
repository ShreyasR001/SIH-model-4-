import React from 'react';
import Icon from '../../../components/AppIcon';
import MappingConfidenceIndicator from '../../../components/ui/MappingConfidenceIndicator';

const RecentActivityFeed = ({ activities = [], className = "" }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'mapping':
        return 'Search';
      case 'patient':
        return 'User';
      case 'diagnosis':
        return 'FileText';
      case 'batch':
        return 'Database';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'mapping':
        return 'text-primary bg-primary/10';
      case 'patient':
        return 'text-accent bg-accent/10';
      case 'diagnosis':
        return 'text-success bg-success/10';
      case 'batch':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className={`bg-card border rounded-lg medical-shadow-sm ${className}`}>
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <Icon name="Clock" size={20} className="text-muted-foreground" />
        </div>
      </div>
      <div className="p-6">
        {activities?.length > 0 ? (
          <div className="space-y-4">
            {activities?.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`p-2 rounded-lg ${getActivityColor(activity?.type)}`}>
                  <Icon name={getActivityIcon(activity?.type)} size={16} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {activity?.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activity?.description}
                      </p>
                      
                      {activity?.mapping && (
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-xs font-mono bg-muted px-2 py-1 rounded">
                            {activity?.mapping?.ayushTerm}
                          </span>
                          <Icon name="ArrowRight" size={12} className="text-muted-foreground" />
                          <span className="text-xs font-mono bg-primary/10 text-primary px-2 py-1 rounded">
                            {activity?.mapping?.icdCode}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col items-end space-y-2">
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(activity?.timestamp)}
                      </span>
                      
                      {activity?.confidence && (
                        <MappingConfidenceIndicator 
                          confidence={activity?.confidence}
                          size="sm"
                          showLabel={false}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">No recent activity</p>
            <p className="text-xs text-muted-foreground mt-1">
              Start mapping AYUSH terms to see activity here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivityFeed;