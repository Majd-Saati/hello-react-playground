import React from "react";
import "./EnhancedSection.css";

const EnhancedSection = ({ icon: Icon, name, text, img, color = "blue", imageFirst = false, isActive = false, subtitle }) => {
  return (
    <div className={`enhanced-section ${imageFirst ? 'image-first' : 'text-first'} ${isActive ? 'active' : ''}`}>
      <div className="section-content">
        <div className="text-content">
          <div className="content-header">
            <div className={`icon-container color-${color}`}>
              <div className="icon-background"></div>
              <Icon className="section-icon" size={32} />
            </div>
            <div className="title-section">
              <h3 className="section-title">{name}</h3>
              {subtitle && <p className="section-subtitle">{subtitle}</p>}
            </div>
          </div>
          <div className="section-text">
            <p>{text}</p>
          </div>
        </div>
        
        <div className="image-content">
          <div className="image-wrapper">
            <img src={img} alt={name} className="section-image" />
            <div className="image-overlay"></div>
          </div>
        </div>
      </div>
      
      <div className="section-decoration">
        <div className={`decoration-shape color-${color}`}></div>
      </div>
    </div>
  );
};

export default EnhancedSection;