import React from 'react';
import Icon from '../../../components/AppIcon';

const PatientStatsPanel = ({ stats = {} }) => {
  const defaultStats = {
    totalPatients: 0,
    newThisMonth: 0,
    activeDiagnoses: 0,
    ayushDistribution: {
      ayurveda: 0,
      siddha: 0,
      unani: 0
    },
    recentActivity: []
  };

  const currentStats = { ...defaultStats, ...stats };

  const statCards = [
    {
      title: "Total Patients",
      value: currentStats?.totalPatients,
      icon: "Users",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "New This Month",
      value: currentStats?.newThisMonth,
      icon: "UserPlus",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      title: "Active Diagnoses",
      value: currentStats?.activeDiagnoses,
      icon: "Activity",
      color: "text-warning",
      bgColor: "bg-warning/10"
    }
  ];

  const ayushSystems = [
    {
      name: "Ayurveda",
      count: currentStats?.ayushDistribution?.ayurveda,
      color: "bg-primary",
      percentage: currentStats?.totalPatients > 0 ? 
        Math.round((currentStats?.ayushDistribution?.ayurveda / currentStats?.totalPatients) * 100) : 0
    },
    {
      name: "Siddha",
      count: currentStats?.ayushDistribution?.siddha,
      color: "bg-success",
      percentage: currentStats?.totalPatients > 0 ? 
        Math.round((currentStats?.ayushDistribution?.siddha / currentStats?.totalPatients) * 100) : 0
    },
    {
      name: "Unani",
      count: currentStats?.ayushDistribution?.unani,
      color: "bg-accent",
      percentage: currentStats?.totalPatients > 0 ? 
        Math.round((currentStats?.ayushDistribution?.unani / currentStats?.totalPatients) * 100) : 0
    }
  ];

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards?.map((stat, index) => (
          <div key={index} className="bg-card rounded-lg border border-border p-4 medical-shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat?.title}</p>
                <p className="text-2xl font-semibold text-foreground mt-1">{stat?.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
                <Icon name={stat?.icon} size={24} className={stat?.color} />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* AYUSH System Distribution */}
      <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">AYUSH System Distribution</h3>
        
        <div className="space-y-4">
          {ayushSystems?.map((system, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${system?.color}`}></div>
                <span className="text-sm font-medium text-foreground">{system?.name}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${system?.color} medical-transition`}
                    style={{ width: `${system?.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {system?.count}
                </span>
                <span className="text-xs text-muted-foreground w-8 text-right">
                  {system?.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {currentStats?.totalPatients === 0 && (
          <div className="text-center py-8">
            <Icon name="BarChart3" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">
              No patient data available yet
            </p>
          </div>
        )}
      </div>
      {/* Recent Activity */}
      <div className="bg-card rounded-lg border border-border p-6 medical-shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
        
        {currentStats?.recentActivity?.length > 0 ? (
          <div className="space-y-3">
            {currentStats?.recentActivity?.slice(0, 5)?.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30">
                <div className={`w-8 h-8 rounded-full ${activity?.bgColor} flex items-center justify-center flex-shrink-0`}>
                  <Icon name={activity?.icon} size={16} className={activity?.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{activity?.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity?.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Icon name="Clock" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">
              No recent activity
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientStatsPanel;