import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PatientTable = ({ 
  patients = [], 
  onViewPatient = () => {}, 
  onAddDiagnosis = () => {}, 
  onViewHistory = () => {},
  loading = false 
}) => {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedPatients = patients?.filter(patient => 
      patient?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      patient?.id?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      patient?.recentDiagnosis?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    )?.sort((a, b) => {
      let aValue = a?.[sortField];
      let bValue = b?.[sortField];
      
      if (sortField === 'registrationDate' || sortField === 'lastVisit') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="bg-card rounded-lg border border-border medical-shadow-sm">
        <div className="p-6 flex items-center justify-center">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-muted-foreground">Loading patients...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border medical-shadow-sm">
      {/* Search Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Patient Records</h2>
            <p className="text-sm text-muted-foreground">
              {filteredAndSortedPatients?.length} of {patients?.length} patients
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="w-64"
              />
              <Icon 
                name="Search" 
                size={16} 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" 
              />
            </div>
            
            <Link to="/patient-registration">
              <Button variant="default" iconName="Plus" iconPosition="left">
                Add Patient
              </Button>
            </Link>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary medical-transition"
                >
                  <span>Patient Name</span>
                  <Icon name={getSortIcon('name')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="text-sm font-medium text-foreground">Patient ID</span>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('registrationDate')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary medical-transition"
                >
                  <span>Registration</span>
                  <Icon name={getSortIcon('registrationDate')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="text-sm font-medium text-foreground">Recent Diagnosis</span>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('lastVisit')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary medical-transition"
                >
                  <span>Last Visit</span>
                  <Icon name={getSortIcon('lastVisit')} size={14} />
                </button>
              </th>
              <th className="text-right p-4">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedPatients?.map((patient) => (
              <tr key={patient?.id} className="border-b border-border hover:bg-muted/30 medical-transition">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} color="white" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{patient?.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {patient?.age} years, {patient?.gender}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="font-mono text-sm text-foreground">{patient?.id}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">{formatDate(patient?.registrationDate)}</span>
                </td>
                <td className="p-4">
                  <div className="flex flex-col space-y-1">
                    <span className="text-sm text-foreground">{patient?.recentDiagnosis}</span>
                    <span className="text-xs text-muted-foreground">{patient?.ayushSystem}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">{formatDate(patient?.lastVisit)}</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewPatient(patient)}
                      iconName="Eye"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onAddDiagnosis(patient)}
                      iconName="Plus"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewHistory(patient)}
                      iconName="History"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="md:hidden">
        {filteredAndSortedPatients?.map((patient) => (
          <div key={patient?.id} className="p-4 border-b border-border last:border-b-0">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Icon name="User" size={18} color="white" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{patient?.name}</div>
                  <div className="text-sm text-muted-foreground font-mono">{patient?.id}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewPatient(patient)}
                  iconName="Eye"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onAddDiagnosis(patient)}
                  iconName="Plus"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewHistory(patient)}
                  iconName="History"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Age/Gender:</span>
                <div className="text-foreground">{patient?.age} years, {patient?.gender}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Last Visit:</span>
                <div className="text-foreground">{formatDate(patient?.lastVisit)}</div>
              </div>
              <div className="col-span-2">
                <span className="text-muted-foreground">Recent Diagnosis:</span>
                <div className="text-foreground">{patient?.recentDiagnosis}</div>
                <div className="text-xs text-accent mt-1">{patient?.ayushSystem}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredAndSortedPatients?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No patients found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm ? 'Try adjusting your search terms' : 'Start by registering your first patient'}
          </p>
          <Link to="/patient-registration">
            <Button variant="default" iconName="Plus" iconPosition="left">
              Register Patient
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default PatientTable;