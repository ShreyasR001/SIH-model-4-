import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import QuickAccessCard from './components/QuickAccessCard';
import MetricsCard from './components/MetricsCard';
import RecentActivityFeed from './components/RecentActivityFeed';
import SearchBar from './components/SearchBar';
import SystemStatusPanel from './components/SystemStatusPanel';

const Dashboard = () => {
  // Mock data for dashboard metrics
  const dashboardMetrics = [
    {
      title: "Total Mappings",
      value: "2,847",
      change: "+12%",
      changeType: "positive",
      icon: "Search",
      description: "AYUSH to ICD-11 mappings performed this month"
    },
    {
      title: "Active Patients",
      value: "156",
      change: "+8",
      changeType: "positive", 
      icon: "Users",
      description: "Patients with recent diagnosis entries"
    },
    {
      title: "Avg Confidence",
      value: "87.3%",
      change: "+2.1%",
      changeType: "positive",
      icon: "TrendingUp",
      description: "Average mapping confidence score",
      showProgress: true,
      progressValue: 87.3
    },
    {
      title: "Success Rate",
      value: "94.2%",
      change: "0%",
      changeType: "neutral",
      icon: "CheckCircle",
      description: "Successful mapping completion rate",
      showProgress: true,
      progressValue: 94.2
    }
  ];

  // Mock data for quick access cards
  const quickAccessItems = [
    {
      title: "Search AYUSH Terms",
      description: "Find ICD-11 mappings for traditional medicine terminology with AI-powered semantic search and confidence scoring.",
      icon: "Search",
      route: "/ayush-term-search",
      color: "primary",
      stats: { value: "2.8K", label: "searches today" }
    },
    {
      title: "Patient Registration",
      description: "Register new patients and manage demographic information for AYUSH diagnosis tracking and EMR integration.",
      icon: "UserPlus",
      route: "/patient-registration", 
      color: "accent",
      stats: { value: "23", label: "new today" }
    },
    {
      title: "Recent Mappings",
      description: "View and manage recent AYUSH to ICD-11 term mappings with detailed confidence scores and validation status.",
      icon: "History",
      route: "/mapping-history",
      color: "success",
      stats: { value: "47", label: "this week" }
    },
    {
      title: "Batch Processing",
      description: "Process multiple AYUSH terms simultaneously for efficient bulk mapping operations and data import workflows.",
      icon: "Database",
      route: "/mapping-history",
      color: "warning",
      stats: { value: "5", label: "queued" }
    }
  ];

  // Mock data for recent activity
  const recentActivities = [
    {
      type: "mapping",
      title: "AYUSH Term Mapped",
      description: "Successfully mapped 'Vata Dosha Imbalance' to ICD-11 classification",
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
      confidence: 92,
      mapping: {
        ayushTerm: "Vata Dosha",
        icdCode: "MB23.0Z"
      }
    },
    {
      type: "patient",
      title: "New Patient Registered",
      description: "Patient ID: P-2024-0156 registered with complete demographic data",
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
    },
    {
      type: "diagnosis",
      title: "Diagnosis Entry Added",
      description: "AYUSH diagnosis recorded for patient with ICD-11 mapping validation",
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      confidence: 85,
      mapping: {
        ayushTerm: "Pitta Aggravation",
        icdCode: "MB23.1Z"
      }
    },
    {
      type: "batch",
      title: "Batch Processing Complete",
      description: "Successfully processed 25 AYUSH terms with average 89% confidence",
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      confidence: 89
    },
    {
      type: "mapping",
      title: "High Confidence Mapping",
      description: "Excellent match found for \'Kapha Stagnation\' with 96% confidence",
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      confidence: 96,
      mapping: {
        ayushTerm: "Kapha Stagnation",
        icdCode: "MB23.2Z"
      }
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - AYUSH-ICD Mapper</title>
        <meta name="description" content="Healthcare dashboard for AYUSH to ICD-11 terminology mapping with patient management and diagnostic tools" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Welcome to AYUSH-ICD Mapper
                  </h1>
                  <p className="text-muted-foreground">
                    Seamlessly bridge traditional AYUSH medicine with modern ICD-11 coding systems
                  </p>
                </div>
                <div className="hidden lg:flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>Last updated:</span>
                  <span className="font-medium">
                    {new Date()?.toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <SearchBar className="mb-8" />

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {dashboardMetrics?.map((metric, index) => (
                <MetricsCard
                  key={index}
                  title={metric?.title}
                  value={metric?.value}
                  change={metric?.change}
                  changeType={metric?.changeType}
                  icon={metric?.icon}
                  description={metric?.description}
                  showProgress={metric?.showProgress}
                  progressValue={metric?.progressValue}
                />
              ))}
            </div>

            {/* Quick Access Cards */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">Quick Access</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickAccessItems?.map((item, index) => (
                  <QuickAccessCard
                    key={index}
                    title={item?.title}
                    description={item?.description}
                    icon={item?.icon}
                    route={item?.route}
                    color={item?.color}
                    stats={item?.stats}
                  />
                ))}
              </div>
            </div>

            {/* Activity and Status Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RecentActivityFeed activities={recentActivities} />
              </div>
              
              <div className="lg:col-span-1">
                <SystemStatusPanel 
                  systemHealth="good"
                  lastUpdate={new Date(Date.now() - 1800000)}
                  mappingDatabase={{
                    total: 15420,
                    lastSync: new Date(Date.now() - 3600000)
                  }}
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;