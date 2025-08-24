import React from "react";
import { Download, ExternalLink } from "lucide-react";
import "./EnhancedRegulationCard.css";

const EnhancedRegulationCard = ({ 
  title, 
  description, 
  downloadLink, 
  icon: Icon, 
  color = "blue", 
  category,
  t 
}) => {
  const handleDownload = (e) => {
    e.preventDefault();
    window.open(downloadLink, '_blank');
  };

  return (
    <div className={`enhanced-regulation-card color-${color}`}>
      <div className="card-header">
        <div className="icon-container">
          <div className="icon-background"></div>
          <Icon className="card-icon" size={28} />
        </div>
        <div className="category-badge">{category}</div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
      
      <div className="card-footer">
        <button 
          className="download-button"
          onClick={handleDownload}
          aria-label={`Download ${title}`}
        >
          <Download size={18} className="download-icon" />
          <span>{t("Download")}</span>
          {/* <ExternalLink size={16} className="external-icon" /> */}
        </button>
      </div>
      
      <div className="card-hover-effect"></div>
    </div>
  );
};

export default EnhancedRegulationCard;