import React from 'react';
import Icon from '../AppIcon';
import MappingConfidenceIndicator from './MappingConfidenceIndicator';

const SearchSuggestionPanel = ({ 
  suggestions = [], 
  isVisible = false, 
  onSelectSuggestion = () => {},
  loading = false,
  className = "" 
}) => {
  if (!isVisible) return null;

  return (
    <div className={`absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg medical-shadow-md z-20 max-h-80 overflow-y-auto ${className}`}>
      {loading ? (
        <div className="p-4 flex items-center justify-center space-x-2">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-muted-foreground">Searching AYUSH terms...</span>
        </div>
      ) : suggestions?.length > 0 ? (
        <div className="py-2">
          {suggestions?.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSelectSuggestion(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-muted medical-transition focus:bg-muted focus:outline-none"
            >
              <div className="flex items-start justify-between space-x-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-sm font-medium text-foreground truncate">
                      {suggestion?.term}
                    </span>
                    {suggestion?.system && (
                      <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full font-mono">
                        {suggestion?.system}
                      </span>
                    )}
                  </div>
                  
                  {suggestion?.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {suggestion?.description}
                    </p>
                  )}
                  
                  {suggestion?.icdMapping && (
                    <div className="flex items-center space-x-2">
                      <Icon name="ArrowRight" size={12} className="text-muted-foreground" />
                      <span className="text-xs font-mono text-primary">
                        {suggestion?.icdMapping?.code}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {suggestion?.icdMapping?.title}
                      </span>
                    </div>
                  )}
                </div>
                
                {suggestion?.confidence && (
                  <div className="flex-shrink-0">
                    <MappingConfidenceIndicator 
                      confidence={suggestion?.confidence}
                      size="sm"
                    />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="p-4 text-center">
          <Icon name="Search" size={24} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No AYUSH terms found</p>
          <p className="text-xs text-muted-foreground mt-1">
            Try different keywords or check spelling
          </p>
        </div>
      )}
      {suggestions?.length > 0 && (
        <div className="border-t border-border px-4 py-2 bg-muted/50">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{suggestions?.length} results found</span>
            <div className="flex items-center space-x-1">
              <Icon name="Lightbulb" size={12} />
              <span>Use ↑↓ to navigate, Enter to select</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchSuggestionPanel;