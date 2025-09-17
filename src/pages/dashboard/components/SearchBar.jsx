import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchBar = ({ className = "" }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const exampleTerms = [
    "Vata Dosha",
    "Pitta Imbalance", 
    "Kapha Disorder",
    "Ama Toxins",
    "Ojas Depletion",
    "Prana Disturbance"
  ];

  const handleSearch = (term = searchTerm) => {
    if (term?.trim()) {
      navigate(`/ayush-term-search?q=${encodeURIComponent(term?.trim())}`);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  const handleExampleClick = (term) => {
    setSearchTerm(term);
    handleSearch(term);
  };

  return (
    <div className={`bg-card border rounded-lg medical-shadow-sm p-6 ${className}`}>
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Search AYUSH Terms
        </h2>
        <p className="text-sm text-muted-foreground">
          Find ICD-11 mappings for traditional medicine terminology
        </p>
      </div>
      <div className="relative mb-4">
        <div className="relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter AYUSH term (e.g., Vata Dosha, Pitta Imbalance...)"
            className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent medical-transition"
          />
        </div>
        
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
          <Button
            variant="default"
            size="sm"
            onClick={() => handleSearch()}
            disabled={!searchTerm?.trim()}
            iconName="Search"
            iconPosition="left"
          >
            Search
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Icon name="Lightbulb" size={16} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground font-medium">
            Try these example terms:
          </span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {exampleTerms?.map((term, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(term)}
              className="px-3 py-1.5 bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary text-xs rounded-full border border-border hover:border-primary/20 medical-transition"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;