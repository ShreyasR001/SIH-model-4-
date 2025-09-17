import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import SearchSuggestionPanel from '../../../components/ui/SearchSuggestionPanel';

const SearchInterface = ({ 
  onSearch = () => {}, 
  onSelectSuggestion = () => {},
  loading = false,
  className = "" 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionLoading, setSuggestionLoading] = useState(false);

  const exampleTerms = [
    { term: "Vata Dosha Imbalance", system: "Ayurveda", category: "Constitutional" },
    { term: "Pitta Aggravation", system: "Ayurveda", category: "Metabolic" },
    { term: "Kapha Stagnation", system: "Ayurveda", category: "Structural" },
    { term: "Mizaj Imbalance", system: "Unani", category: "Temperament" },
    { term: "Tridosha Vitiation", system: "Ayurveda", category: "Multi-system" },
    { term: "Balgham Excess", system: "Unani", category: "Humoral" },
    { term: "Muyal Kuttram", system: "Siddha", category: "Wind Disorder" },
    { term: "Azal Kuttram", system: "Siddha", category: "Fire Disorder" }
  ];

  const mockSuggestions = [
    {
      term: "Vata Dosha Imbalance",
      system: "Ayurveda",
      description: "Constitutional disorder characterized by excessive wind element causing dryness, movement irregularities, and nervous system dysfunction",
      icdMapping: {
        code: "QA02.0",
        title: "Traditional medicine constitutional disorders"
      },
      confidence: 92
    },
    {
      term: "Vata Prakopa",
      system: "Ayurveda", 
      description: "Aggravated wind element leading to digestive and neurological symptoms",
      icdMapping: {
        code: "QA02.1", 
        title: "Traditional medicine elemental imbalances"
      },
      confidence: 87
    },
    {
      term: "Vata Vriddhi",
      system: "Ayurveda",
      description: "Increased wind element causing joint pain, constipation, and anxiety",
      icdMapping: {
        code: "QA02.2",
        title: "Traditional medicine systemic disorders"
      },
      confidence: 83
    }
  ];

  useEffect(() => {
    if (searchTerm?.length > 2) {
      setSuggestionLoading(true);
      const timer = setTimeout(() => {
        setSuggestions(mockSuggestions?.filter(s => 
          s?.term?.toLowerCase()?.includes(searchTerm?.toLowerCase())
        ));
        setSuggestionLoading(false);
        setShowSuggestions(true);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setShowSuggestions(false);
      setSuggestions([]);
    }
  }, [searchTerm]);

  const handleSearch = () => {
    if (searchTerm?.trim()) {
      onSearch({
        term: searchTerm,
        language: selectedLanguage,
        timestamp: new Date()?.toISOString()
      });
      setShowSuggestions(false);
    }
  };

  const handleExampleClick = (example) => {
    setSearchTerm(example?.term);
    onSearch({
      term: example?.term,
      language: selectedLanguage,
      system: example?.system,
      timestamp: new Date()?.toISOString()
    });
  };

  const handleSuggestionSelect = (suggestion) => {
    setSearchTerm(suggestion?.term);
    setShowSuggestions(false);
    onSelectSuggestion(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className={`bg-card rounded-lg border border-border medical-shadow-md p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Search" size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">AYUSH Term Search</h2>
            <p className="text-sm text-muted-foreground">Find ICD-11 mappings for traditional medicine terms</p>
          </div>
        </div>

        {/* Language Toggle */}
        <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
          <button
            onClick={() => setSelectedLanguage('english')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md medical-transition ${
              selectedLanguage === 'english' ?'bg-card text-foreground medical-shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setSelectedLanguage('sanskrit')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md medical-transition ${
              selectedLanguage === 'sanskrit' ?'bg-card text-foreground medical-shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Sanskrit
          </button>
        </div>
      </div>
      {/* Search Input */}
      <div className="relative mb-6">
        <div className="flex space-x-3">
          <div className="flex-1 relative">
            <Input
              type="search"
              placeholder={selectedLanguage === 'english' 
                ? "Enter AYUSH term (e.g., Vata Dosha Imbalance)" 
                : "आयुष शब्द दर्ज करें (उदा. वात दोष असंतुलन)"
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="pr-12"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Icon name="Search" size={18} className="text-muted-foreground" />
            </div>
            
            <SearchSuggestionPanel
              suggestions={suggestions}
              isVisible={showSuggestions}
              onSelectSuggestion={handleSuggestionSelect}
              loading={suggestionLoading}
            />
          </div>
          
          <Button
            onClick={handleSearch}
            loading={loading}
            disabled={!searchTerm?.trim()}
            iconName="Search"
            iconPosition="left"
            className="px-6"
          >
            Search
          </Button>
        </div>
      </div>
      {/* Example Terms */}
      <div>
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Lightbulb" size={16} className="text-accent" />
          <span className="text-sm font-medium text-foreground">Example Terms</span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {exampleTerms?.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              className="inline-flex items-center space-x-2 px-3 py-2 bg-muted hover:bg-accent/10 border border-border hover:border-accent/30 rounded-lg text-sm medical-transition group"
            >
              <span className="text-foreground group-hover:text-accent medical-transition">
                {example?.term}
              </span>
              <span className="text-xs px-2 py-0.5 bg-accent/10 text-accent rounded-full font-mono">
                {example?.system}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchInterface;