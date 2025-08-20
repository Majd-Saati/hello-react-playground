import React from "react";
import { Crown, Star, User } from "lucide-react";
import "./EnhancedMember.css";

const EnhancedMember = ({ name, position, imgSrc, isChairman = false, isViceChairman = false, index = 0 }) => {
  const getRoleIcon = () => {
    if (isChairman) return Crown;
    if (isViceChairman) return Star;
    return User;
  };

  const getRoleClass = () => {
    if (isChairman) return "chairman";
    if (isViceChairman) return "vice-chairman";
    return "member";
  };

  const Icon = getRoleIcon();

  return (
    <div className={`enhanced-member ${getRoleClass()}`} style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="member-card">
        <div className="member-image-container">
          <img src={imgSrc} alt={name} className="member-image" />
          <div className="image-overlay">
            <div className="role-badge">
              <Icon size={16} className="role-icon" />
            </div>
          </div>
        </div>
        
        <div className="member-content">
          <h4 className="member-name">{name}</h4>
          <p className="member-position">{position}</p>
        </div>
        
        <div className="member-hover-effect"></div>
      </div>
    </div>
  );
};

export default EnhancedMember;