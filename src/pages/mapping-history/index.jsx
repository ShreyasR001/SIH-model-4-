import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MappingHistoryTable from './components/MappingHistoryTable';
import MappingFilters from './components/MappingFilters';
import MappingAnalytics from './components/MappingAnalytics';
import MappingDetailsModal from './components/MappingDetailsModal';

const MappingHistory = () => {
  const [activeView, setActiveView] = useState('table');
  const [mappings, setMappings] = useState([]);
  const [filteredMappings, setFilteredMappings] = useState([]);
  const [selectedMapping, setSelectedMapping] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [sortField, setSortField] = useState('mappingDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [loading, setLoading] = useState(true);

  // Mock data for mapping history
  const mockMappings = [
    {
      id: 'MAP001',
      ayushTerm: 'Agnimandya',
      ayushDescription: 'Digestive fire weakness leading to poor digestion and metabolism',
      system: 'Ayurveda',
      language: 'Sanskrit',
      icdCode: 'MG30.0',
      icdDescription: 'Functional dyspepsia with digestive enzyme deficiency',
      confidence: 89,
      mappingDate: '2025-01-15T09:30:00Z',
      mappedBy: 'Dr. Sarah Johnson',
      validated: true,
      patient: {
        id: 'P001',
        name: 'Rajesh Kumar'
      }
    },
    {
      id: 'MAP002',
      ayushTerm: 'Kasa',
      ayushDescription: 'Chronic cough with respiratory distress',
      system: 'Ayurveda',
      language: 'Sanskrit',
      icdCode: 'CA20.1',
      icdDescription: 'Chronic cough of unknown origin',
      confidence: 92,
      mappingDate: '2025-01-14T14:20:00Z',
      mappedBy: 'Dr. Michael Chen',
      validated: false,
      patient: {
        id: 'P002',
        name: 'Priya Sharma'
      }
    },
    {
      id: 'MAP003',
      ayushTerm: 'Sandhivata',
      ayushDescription: 'Joint pain and stiffness with degenerative changes',
      system: 'Ayurveda',
      language: 'Sanskrit',
      icdCode: 'FB56.0',
      icdDescription: 'Osteoarthritis of multiple joints',
      confidence: 95,
      mappingDate: '2025-01-13T11:45:00Z',
      mappedBy: 'Dr. Anita Patel',
      validated: true,
      patient: {
        id: 'P003',
        name: 'Suresh Reddy'
      }
    },
    {
      id: 'MAP004',
      ayushTerm: 'Amlapitta',
      ayushDescription: 'Hyperacidity with burning sensation in stomach',
      system: 'Ayurveda',
      language: 'Sanskrit',
      icdCode: 'DA60.0',
      icdDescription: 'Gastroesophageal reflux disease',
      confidence: 87,
      mappingDate: '2025-01-12T16:10:00Z',
      mappedBy: 'Dr. Ravi Kumar',
      validated: false,
      patient: null
    },
    {
      id: 'MAP005',
      ayushTerm: 'Madhumeha',
      ayushDescription: 'Sweet urine disease with metabolic disturbances',
      system: 'Ayurveda',
      language: 'Sanskrit',
      icdCode: '5A11',
      icdDescription: 'Type 2 diabetes mellitus',
      confidence: 96,
      mappingDate: '2025-01-11T08:30:00Z',
      mappedBy: 'Dr. Kavita Singh',
      validated: true,
      patient: {
        id: 'P005',
        name: 'Amit Gupta'
      }
    },
    {
      id: 'MAP006',
      ayushTerm: 'Vali Noi',
      ayushDescription: 'Neurological disorder affecting movement and coordination',
      system: 'Siddha',
      language: 'Tamil',
      icdCode: '8A00.2',
      icdDescription: 'Movement disorders, unspecified',
      confidence: 78,
      mappingDate: '2025-01-10T13:25:00Z',
      mappedBy: 'Dr. Tamil Selvan',
      validated: false,
      patient: {
        id: 'P006',
        name: 'Lakshmi Devi'
      }
    },
    {
      id: 'MAP007',
      ayushTerm: 'Waja-ul-Mafasil',
      ayushDescription: 'Joint pain with inflammatory characteristics',
      system: 'Unani',
      language: 'Arabic',
      icdCode: 'FB52.1',
      icdDescription: 'Inflammatory arthritis, unspecified',
      confidence: 84,
      mappingDate: '2025-01-09T10:15:00Z',
      mappedBy: 'Dr. Ahmed Hassan',
      validated: true,
      patient: {
        id: 'P007',
        name: 'Fatima Khan'
      }
    },
    {
      id: 'MAP008',
      ayushTerm: 'Shotha',
      ayushDescription: 'Generalized swelling and fluid retention',
      system: 'Ayurveda',
      language: 'Sanskrit',
      icdCode: 'MG29.3',
      icdDescription: 'Fluid retention and edema',
      confidence: 91,
      mappingDate: '2025-01-08T15:40:00Z',
      mappedBy: 'Dr. Deepak Chopra',
      validated: true,
      patient: {
        id: 'P008',
        name: 'Meera Joshi'
      }
    }
  ];

  // Mock analytics data
  const mockAnalyticsData = {
    accuracyTrends: [
      { month: 'Jul', accuracy: 82 },
      { month: 'Aug', accuracy: 85 },
      { month: 'Sep', accuracy: 87 },
      { month: 'Oct', accuracy: 89 },
      { month: 'Nov', accuracy: 91 },
      { month: 'Dec', accuracy: 88 },
      { month: 'Jan', accuracy: 92 }
    ],
    topMappedTerms: [
      { term: 'Agnimandya', count: 45 },
      { term: 'Madhumeha', count: 38 },
      { term: 'Sandhivata', count: 32 },
      { term: 'Kasa', count: 28 },
      { term: 'Amlapitta', count: 24 }
    ],
    systemDistribution: [
      { system: 'Ayurveda', count: 1847 },
      { system: 'Siddha', count: 623 },
      { system: 'Unani', count: 377 }
    ],
    monthlyMappings: [
      { month: 'Jul', mappings: 234 },
      { month: 'Aug', mappings: 267 },
      { month: 'Sep', mappings: 298 },
      { month: 'Oct', mappings: 312 },
      { month: 'Nov', mappings: 289 },
      { month: 'Dec', mappings: 245 },
      { month: 'Jan', mappings: 278 }
    ]
  };

  useEffect(() => {
    // Simulate loading data
    const loadData = async () => {
      setLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMappings(mockMappings);
      setFilteredMappings(mockMappings);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleSort = (field) => {
    const direction = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortDirection(direction);

    const sorted = [...filteredMappings]?.sort((a, b) => {
      let aValue = a?.[field];
      let bValue = b?.[field];

      if (field === 'mappingDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredMappings(sorted);
  };

  const handleFilterChange = (filters) => {
    let filtered = [...mappings];

    // Apply search term filter
    if (filters?.searchTerm) {
      const searchLower = filters?.searchTerm?.toLowerCase();
      filtered = filtered?.filter(mapping =>
        mapping?.ayushTerm?.toLowerCase()?.includes(searchLower) ||
        mapping?.icdCode?.toLowerCase()?.includes(searchLower) ||
        mapping?.icdDescription?.toLowerCase()?.includes(searchLower) ||
        mapping?.mappedBy?.toLowerCase()?.includes(searchLower)
      );
    }

    // Apply AYUSH system filter
    if (filters?.ayushSystem) {
      filtered = filtered?.filter(mapping =>
        mapping?.system?.toLowerCase() === filters?.ayushSystem?.toLowerCase()
      );
    }

    // Apply validation status filter
    if (filters?.validationStatus) {
      const isValidated = filters?.validationStatus === 'validated';
      filtered = filtered?.filter(mapping => mapping?.validated === isValidated);
    }

    // Apply confidence range filter
    if (filters?.confidenceRange?.min > 0 || filters?.confidenceRange?.max < 100) {
      filtered = filtered?.filter(mapping =>
        mapping?.confidence >= filters?.confidenceRange?.min &&
        mapping?.confidence <= filters?.confidenceRange?.max
      );
    }

    // Apply date range filter
    if (filters?.dateRange?.start || filters?.dateRange?.end) {
      filtered = filtered?.filter(mapping => {
        const mappingDate = new Date(mapping.mappingDate);
        const startDate = filters?.dateRange?.start ? new Date(filters.dateRange.start) : null;
        const endDate = filters?.dateRange?.end ? new Date(filters.dateRange.end) : null;

        if (startDate && mappingDate < startDate) return false;
        if (endDate && mappingDate > endDate) return false;
        return true;
      });
    }

    // Apply mapped by filter
    if (filters?.mappedBy) {
      const mappedByLower = filters?.mappedBy?.toLowerCase();
      filtered = filtered?.filter(mapping =>
        mapping?.mappedBy?.toLowerCase()?.includes(mappedByLower)
      );
    }

    setFilteredMappings(filtered);
  };

  const handleClearFilters = () => {
    setFilteredMappings(mappings);
  };

  const handleViewDetails = (mapping) => {
    setSelectedMapping(mapping);
    setIsDetailsModalOpen(true);
  };

  const handleReMap = (mapping) => {
    console.log('Re-mapping:', mapping);
    // Implement re-mapping logic
  };

  const handleValidate = (mapping) => {
    console.log('Validating:', mapping);
    // Update mapping validation status
    const updatedMappings = mappings?.map(m =>
      m?.id === mapping?.id ? { ...m, validated: true } : m
    );
    setMappings(updatedMappings);
    setFilteredMappings(updatedMappings);
  };

  const handleExportMapping = (mapping) => {
    console.log('Exporting:', mapping);
    // Implement export logic
  };

  const viewOptions = [
    { id: 'table', label: 'Table View', icon: 'Table' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Mapping History - AYUSH-ICD Mapper</title>
          <meta name="description" content="View and analyze AYUSH-ICD term mapping history with comprehensive filtering and analytics" />
        </Helmet>
        <Header />
        <div className="pt-16">
          <div className="flex items-center justify-center h-96">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-lg text-muted-foreground">Loading mapping history...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Mapping History - AYUSH-ICD Mapper</title>
        <meta name="description" content="View and analyze AYUSH-ICD term mapping history with comprehensive filtering and analytics" />
      </Helmet>
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="History" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Mapping History</h1>
                <p className="text-muted-foreground mt-1">
                  Track and analyze AYUSH-ICD term mappings for clinical insights
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center bg-muted rounded-lg p-1">
                {viewOptions?.map((option) => (
                  <button
                    key={option?.id}
                    onClick={() => setActiveView(option?.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium medical-transition ${
                      activeView === option?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name={option?.icon} size={16} />
                    <span>{option?.label}</span>
                  </button>
                ))}
              </div>
              
              <Button variant="outline" iconName="Download">
                Export All
              </Button>
              
              <Button variant="default" iconName="Plus">
                New Mapping
              </Button>
            </div>
          </div>

          {/* Content Area */}
          <div className="space-y-6">
            {activeView === 'table' && (
              <>
                {/* Filters */}
                <MappingFilters
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  resultCount={filteredMappings?.length}
                />

                {/* Mapping Table */}
                <MappingHistoryTable
                  mappings={filteredMappings}
                  onSort={handleSort}
                  sortField={sortField}
                  sortDirection={sortDirection}
                  onViewDetails={handleViewDetails}
                  onReMap={handleReMap}
                  onValidate={handleValidate}
                />
              </>
            )}

            {activeView === 'analytics' && (
              <MappingAnalytics analyticsData={mockAnalyticsData} />
            )}
          </div>
        </div>
      </div>
      {/* Mapping Details Modal */}
      <MappingDetailsModal
        mapping={selectedMapping}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        onReMap={handleReMap}
        onValidate={handleValidate}
        onExport={handleExportMapping}
      />
    </div>
  );
};

export default MappingHistory;