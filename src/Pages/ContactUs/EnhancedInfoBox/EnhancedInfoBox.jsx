import React from "react";
import "./EnhancedInfoBox.css";

const EnhancedInfoBox = ({ title, desc, icon: Icon, color = "blue" }) => {
  const renderDescription = () => {
    if (Array.isArray(desc)) {
      return desc.map((item, index) => (
        <p key={index} className="info-desc-item">{item}</p>
      ));
    }
    return <p className="info-desc-item">{desc}</p>;
  };

  return (
    <div className={`enhanced-info-box color-${color}`}>
      <div className="info-icon-container">
        <div className="icon-background"></div>
        <Icon className="info-icon" size={24} />
      </div>
      
      <div className="info-content">
        <h4 className="info-title">{title}</h4>
        <div className="info-description">
          {renderDescription()}
        </div>
      </div>
      
      <div className="info-hover-effect"></div>
    </div>
  );
};

export default EnhancedInfoBox;