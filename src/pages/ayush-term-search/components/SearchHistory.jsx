import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchHistory = ({ 
  onSearchHistoryItem = () => {},
  onClearHistory = () => {},
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const mockHistory = [
    {
      id: 1,
      term: "Vata Dosha Imbalance",
      timestamp: new Date(Date.now() - 300000)?.toISOString(),
      resultsCount: 3,
      system: "Ayurveda",
      confidence: 92
    },
    {
      id: 2,
      term: "Pitta Aggravation",
      timestamp: new Date(Date.now() - 900000)?.toISOString(),
      resultsCount: 5,
      system: "Ayurveda",
      confidence: 88
    },
    {
      id: 3,
      term: "Mizaj Imbalance",
      timestamp: new Date(Date.now() - 1800000)?.toISOString(),
      resultsCount: 2,
      system: "Unani",
      confidence: 85
    },
    {
      id: 4,
      term: "Kapha Stagnation",
      timestamp: new Date(Date.now() - 3600000)?.toISOString(),
      resultsCount: 4,
      system: "Ayurveda",
      confidence: 90
    },
    {
      id: 5,
      term: "Tridosha Vitiation",
      timestamp: new Date(Date.now() - 7200000)?.toISOString(),
      resultsCount: 6,
      system: "Ayurveda",
      confidence: 87
    }
  ];

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInMinutes = Math.floor((now - past) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleHistoryItemClick = (item) => {
    onSearchHistoryItem({
      term: item?.term,
      system: item?.system,
      timestamp: new Date()?.toISOString()
    });
  };

  const displayedHistory = isExpanded ? mockHistory : mockHistory?.slice(0, 3);

  return (
    <div className={`bg-card rounded-lg border border-border medical-shadow-sm ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="History" size={18} className="text-primary" />
          <div>
            <span className="font-medium text-foreground">Recent Searches</span>
            <p className="text-xs text-muted-foreground">Quick access to previous queries</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearHistory}
            iconName="Trash2"
            className="text-muted-foreground hover:text-error"
          />
          
          {mockHistory?.length > 3 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            >
              {isExpanded ? 'Less' : 'More'}
            </Button>
          )}
        </div>
      </div>
      {/* History List */}
      <div className="p-4">
        {displayedHistory?.length > 0 ? (
          <div className="space-y-3">
            {displayedHistory?.map((item) => (
              <button
                key={item?.id}
                onClick={() => handleHistoryItemClick(item)}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted medical-transition group"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 medical-transition">
                    <Icon name="Search" size={14} className="text-accent" />
                  </div>
                  
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-foreground truncate">
                        {item?.term}
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-accent/10 text-accent rounded-full font-mono flex-shrink-0">
                        {item?.system}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <span>{formatTimeAgo(item?.timestamp)}</span>
                      <span>•</span>
                      <span>{item?.resultsCount} results</span>
                      <span>•</span>
                      <span>{item?.confidence}% confidence</span>
                    </div>
                  </div>
                </div>

                <Icon name="ArrowRight" size={16} className="text-muted-foreground group-hover:text-foreground medical-transition" />
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <Icon name="History" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No recent searches</p>
            <p className="text-xs text-muted-foreground mt-1">
              Your search history will appear here
            </p>
          </div>
        )}
      </div>
      {/* Footer */}
      {displayedHistory?.length > 0 && (
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Searches are saved locally for quick access</span>
            <div className="flex items-center space-x-1">
              <Icon name="Shield" size={12} />
              <span>Privacy protected</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchHistory;