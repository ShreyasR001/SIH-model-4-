import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import PatientContextBar from '../../components/ui/PatientContextBar';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import SearchInterface from './components/SearchInterface';
import SearchFilters from './components/SearchFilters';
import SearchResults from './components/SearchResults';
import SearchHistory from './components/SearchHistory';
import BidirectionalToggle from './components/BidirectionalToggle';
import Icon from '../../components/AppIcon';


const AyushTermSearch = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [filters, setFilters] = useState({
    ayushSystem: 'all',
    confidenceThreshold: 60,
    matchingType: 'fuzzy',
    bidirectional: false,
    includeDescriptions: true,
    sortBy: 'confidence'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [isBidirectional, setIsBidirectional] = useState(false);

  // Mock patient data
  const mockPatient = {
    id: "P001",
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    lastVisit: "2025-01-15"
  };

  useEffect(() => {
    // Load patient context if available
    const savedPatient = localStorage.getItem('selectedPatient');
    if (savedPatient) {
      setSelectedPatient(JSON.parse(savedPatient));
    }
  }, []);

  const handleSearch = async (searchData) => {
    setSearchLoading(true);
    setSearchTerm(searchData?.term);
    
    // Simulate API call
    setTimeout(() => {
      // Mock search results would be set here
      setSearchResults([]);
      setSearchLoading(false);
    }, 1500);
  };

  const handleSelectSuggestion = (suggestion) => {
    setSearchTerm(suggestion?.term);
    handleSearch({ term: suggestion?.term, language: 'english' });
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // Re-run search with new filters if there's an active search
    if (searchTerm) {
      handleSearch({ term: searchTerm, filters: newFilters });
    }
  };

  const handleResetFilters = () => {
    const defaultFilters = {
      ayushSystem: 'all',
      confidenceThreshold: 60,
      matchingType: 'fuzzy',
      bidirectional: false,
      includeDescriptions: true,
      sortBy: 'confidence'
    };
    setFilters(defaultFilters);
  };

  const handleAddToPatient = (mappingData) => {
    if (!selectedPatient) {
      // Show patient selection modal or redirect to patient management
      alert('Please select a patient first to add this mapping.');
      return;
    }

    // Add mapping to patient record
    console.log('Adding mapping to patient:', {
      patientId: selectedPatient?.id,
      mapping: mappingData
    });
    
    // Show success message
    alert(`Successfully added "${mappingData?.ayushTerm}" to ${selectedPatient?.name}'s record.`);
  };

  const handleViewDetails = (result) => {
    // Navigate to detailed view or show modal
    console.log('Viewing details for:', result);
  };

  const handleSearchHistoryItem = (historyItem) => {
    handleSearch(historyItem);
  };

  const handleClearHistory = () => {
    // Clear search history
    console.log('Clearing search history');
  };

  const handleClearPatient = () => {
    setSelectedPatient(null);
    localStorage.removeItem('selectedPatient');
  };

  const handleSwitchPatient = () => {
    // Navigate to patient selection
    console.log('Switching patient');
  };

  const quickActions = [
    {
      label: 'Toggle Filters',
      icon: 'Filter',
      onClick: () => setShowFilters(!showFilters),
      variant: showFilters ? 'default' : 'outline'
    },
    {
      label: 'Search History',
      icon: 'History',
      onClick: () => setShowHistory(!showHistory),
      variant: showHistory ? 'default' : 'outline'
    },
    {
      label: 'Export Results',
      icon: 'Download',
      onClick: () => console.log('Exporting results'),
      disabled: searchResults?.length === 0
    },
    {
      label: 'Select Patient',
      icon: 'UserPlus',
      onClick: () => setSelectedPatient(mockPatient),
      variant: selectedPatient ? 'success' : 'outline'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>AYUSH Term Search - AYUSH-ICD Mapper</title>
        <meta name="description" content="Search and map AYUSH traditional medicine terms to ICD-11 codes using AI-powered semantic matching" />
      </Helmet>
      <Header />
      {selectedPatient && (
        <PatientContextBar
          patient={selectedPatient}
          onClearPatient={handleClearPatient}
          onSwitchPatient={handleSwitchPatient}
        />
      )}
      <main className={`${selectedPatient ? 'pt-32' : 'pt-16'} pb-8`}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon name="Search" size={24} className="text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">AYUSH Term Search</h1>
                  <p className="text-muted-foreground">
                    Find ICD-11 mappings for traditional medicine terminology using AI-powered semantic matching
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex items-center space-x-4">
                <div className="text-right text-sm">
                  <div className="text-foreground font-medium">
                    {new Date()?.toLocaleDateString('en-US', { 
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                  <div className="text-muted-foreground">
                    {new Date()?.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <QuickActionToolbar
            actions={quickActions}
            context="search"
            className="mb-6"
          />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Left Sidebar */}
            <div className="xl:col-span-1 space-y-6">
              {/* Bidirectional Toggle */}
              <BidirectionalToggle
                isBidirectional={isBidirectional}
                onToggle={setIsBidirectional}
              />

              {/* Search History */}
              {showHistory && (
                <SearchHistory
                  onSearchHistoryItem={handleSearchHistoryItem}
                  onClearHistory={handleClearHistory}
                />
              )}

              {/* Statistics Card */}
              <div className="bg-card rounded-lg border border-border medical-shadow-sm p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="BarChart3" size={18} className="text-primary" />
                  <span className="font-medium text-foreground">Search Statistics</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Terms</span>
                    <span className="text-sm font-medium text-foreground">12,847</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Mapped to ICD-11</span>
                    <span className="text-sm font-medium text-success">9,234</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Avg. Confidence</span>
                    <span className="text-sm font-medium text-primary">87%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Today's Searches</span>
                    <span className="text-sm font-medium text-accent">156</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="xl:col-span-3 space-y-6">
              {/* Search Interface */}
              <SearchInterface
                onSearch={handleSearch}
                onSelectSuggestion={handleSelectSuggestion}
                loading={searchLoading}
              />

              {/* Search Filters */}
              {showFilters && (
                <SearchFilters
                  filters={filters}
                  onFiltersChange={handleFiltersChange}
                  onReset={handleResetFilters}
                />
              )}

              {/* Search Results */}
              <SearchResults
                results={searchResults}
                searchTerm={searchTerm}
                loading={searchLoading}
                onAddToPatient={handleAddToPatient}
                onViewDetails={handleViewDetails}
              />

              {/* Help Section */}
              {!searchTerm && !searchLoading && (
                <div className="bg-card rounded-lg border border-border medical-shadow-sm p-6">
                  <div className="text-center">
                    <Icon name="HelpCircle" size={48} className="text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      How to Use AYUSH Term Search
                    </h3>
                    <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                      Enter traditional medicine terms in English or Sanskrit to find corresponding ICD-11 codes. 
                      Our AI-powered system provides semantic matching with confidence scores.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                      <div className="p-4 bg-muted rounded-lg">
                        <Icon name="Search" size={24} className="text-accent mb-2" />
                        <h4 className="font-medium text-foreground mb-1">1. Search Terms</h4>
                        <p className="text-sm text-muted-foreground">
                          Enter AYUSH terminology or click example terms to get started
                        </p>
                      </div>
                      
                      <div className="p-4 bg-muted rounded-lg">
                        <Icon name="Filter" size={24} className="text-primary mb-2" />
                        <h4 className="font-medium text-foreground mb-1">2. Apply Filters</h4>
                        <p className="text-sm text-muted-foreground">
                          Refine results by system, confidence level, and matching type
                        </p>
                      </div>
                      
                      <div className="p-4 bg-muted rounded-lg">
                        <Icon name="UserPlus" size={24} className="text-success mb-2" />
                        <h4 className="font-medium text-foreground mb-1">3. Add to Patient</h4>
                        <p className="text-sm text-muted-foreground">
                          Select mappings and add them to patient diagnosis records
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AyushTermSearch;