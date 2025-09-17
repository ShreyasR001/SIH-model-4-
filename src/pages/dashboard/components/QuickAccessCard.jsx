import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickAccessCard = ({ 
  title, 
  description, 
  icon, 
  route, 
  color = 'primary',
  stats = null,
  className = "" 
}) => {
  const getColorClasses = (color) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20';
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20';
      case 'success':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20';
      default:
        return 'bg-muted text-muted-foreground border-border hover:bg-muted/80';
    }
  };

  return (
    <Link
      to={route}
      className={`block p-6 bg-card border rounded-lg medical-shadow-sm hover:medical-shadow-md medical-transition group ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${getColorClasses(color)}`}>
          <Icon name={icon} size={24} />
        </div>
        {stats && (
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground">{stats?.value}</div>
            <div className="text-xs text-muted-foreground">{stats?.label}</div>
          </div>
        )}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary medical-transition">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
      <div className="flex items-center justify-between mt-4">
        <span className="text-xs text-muted-foreground">Click to access</span>
        <Icon name="ArrowRight" size={16} className="text-muted-foreground group-hover:text-primary medical-transition" />
      </div>
    </Link>
  );
};

export default QuickAccessCard;