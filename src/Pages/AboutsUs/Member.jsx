import React from "react";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import PropTypes from "prop-types";
import styles from "./AboutsUsPage.module.css";

const Member = ({ name, position, imgSrc, enhanced = false }) => {
  return (
    <Card 
      className={`${styles.memberCard} ${enhanced ? 'enhanced-member-card' : ''}`}
      sx={{
        transition: "transform 0.5s",
        "&:hover": {
          transform: enhanced ? "scale(1.08)" : "scale(1.005)",
        },
      }}
    >
      <CardMedia 
        component="img" 
        image={imgSrc} 
        alt={name}
        className={enhanced ? 'enhanced-member-image' : ''}
        sx={{ 
          height: enhanced ? 280 : 300,
          position: 'relative',
          overflow: 'hidden'
        }}
      />
      {enhanced && <div className="member-image-overlay"></div>}
      
      <CardContent className={enhanced ? 'enhanced-member-content' : ''}>
        <Typography 
          variant="h6" 
          component="div" 
          className={`${styles.memberName} ${enhanced ? 'enhanced-member-name' : ''}`}
        >
          {name}
        </Typography>
        <Typography 
          variant="body2" 
          color="text.secondary"
          className={enhanced ? 'enhanced-member-position' : ''}
        >
          {position}
        </Typography>
      </CardContent>

      {enhanced && (
        <style jsx>{`
          .enhanced-member-card {
            border-radius: 20px !important;
            overflow: hidden !important;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1) !important;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
            position: relative;
            background: linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%);
          }

          .enhanced-member-card:hover {
            transform: translateY(-8px) scale(1.02) !important;
            box-shadow: 0 20px 40px rgba(3, 135, 57, 0.2) !important;
          }

          .enhanced-member-image {
            transition: transform 0.6s ease !important;
          }

          .enhanced-member-card:hover .enhanced-member-image {
            transform: scale(1.1) !important;
          }

          .member-image-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, rgba(3, 135, 57, 0.05) 0%, rgba(102, 223, 152, 0.05) 100%);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 1;
          }

          .enhanced-member-card:hover .member-image-overlay {
            opacity: 1;
          }

          .enhanced-member-content {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 249, 250, 0.95) 100%);
            backdrop-filter: blur(10px);
            border-top: 3px solid transparent;
            border-image: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%) 1;
            position: relative;
            z-index: 2;
          }

          .enhanced-member-name {
            background: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 800 !important;
            font-size: 1.1rem !important;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 0.75rem !important;
            text-align: right !important;
            direction: rtl !important;
          }

          .enhanced-member-position {
            color: #6b7280 !important;
            font-weight: 600 !important;
            font-size: 0.95rem !important;
            line-height: 1.5 !important;
            text-align: right !important;
            direction: rtl !important;
          }

          .enhanced-member-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, rgba(3, 135, 57, 0.02) 0%, rgba(102, 223, 152, 0.02) 100%);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 0;
          }

          .enhanced-member-card:hover::before {
            opacity: 1;
          }

          @media (max-width: 768px) {
            .enhanced-member-name {
              font-size: 1rem !important;
            }
            .enhanced-member-position {
              font-size: 0.875rem !important;
            }
          }
        `}</style>
      )}
    </Card>
  );
};

Member.propTypes = {
  name: PropTypes.string.isRequired,
  position: PropTypes.string.isRequired,
  imgSrc: PropTypes.string.isRequired,
  enhanced: PropTypes.bool,
};

Member.defaultProps = {
  enhanced: false,
};

export default Member;