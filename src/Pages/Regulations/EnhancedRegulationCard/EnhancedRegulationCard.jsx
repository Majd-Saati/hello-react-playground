import React from "react";
import { Download } from "lucide-react";
import "./EnhancedRegulationCard.css";

const EnhancedRegulationCard = ({ 
  title, 
  downloadLink, 
  icon: Icon, 
  t 
}) => {
  const handleDownload = (e) => {
    e.preventDefault();
    window.open(downloadLink, '_blank');
  };

  return (
    <div className="enhanced-regulation-card">
      <div className="regulation-icon-container">
        <div className="regulation-icon-background"></div>
        <Icon className="regulation-icon" size={28} />
      </div>
      
      <div className="regulation-content">
        <h3 className="regulation-title">{title}</h3>
        
        <button 
          className="regulation-download-button"
          onClick={handleDownload}
          aria-label={`Download ${title}`}
        >
          <Download size={18} />
          <span>{t("Download")}</span>
        </button>
      </div>
    </div>
  );
};

export default EnhancedRegulationCard;