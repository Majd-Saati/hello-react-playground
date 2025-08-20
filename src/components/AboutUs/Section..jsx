import { Typography, Grid } from "@mui/material";
import PropTypes from "prop-types";
import classes from "./AboutUs.module.css";

const Section = ({ icon: Icon, title, text, imageFirst, imgSrc, enhanced = false }) => (
  <Grid container my={2} spacing={4} className={enhanced ? 'enhanced-section-grid' : ''}>
    {imageFirst && (
      <Grid item xs={12} sm={6} className={`${classes.imageContainer} ${enhanced ? 'enhanced-image-container' : ''}`}>
        <div className={enhanced ? 'enhanced-image-wrapper' : ''}>
          <img src={imgSrc} alt={title} className={enhanced ? 'enhanced-section-image' : ''} />
          {enhanced && <div className="image-glow-effect"></div>}
        </div>
      </Grid>
    )}
    <Grid item xs={12} sm={6} className={`${classes.textContainer} ${enhanced ? 'enhanced-text-container' : ''}`}>
      <Typography className={`${classes.title} ${enhanced ? 'enhanced-section-title' : ''}`}>
        <div className={enhanced ? 'enhanced-icon-wrapper' : ''}>
          <Icon className={`${classes.icon} ${enhanced ? 'enhanced-section-icon' : ''}`} />
        </div>
        <span className={classes.text}>{title}</span>
      </Typography>
      <Typography variant="body1" className={enhanced ? 'enhanced-section-text' : ''}>{text}</Typography>
    </Grid>
    {!imageFirst && (
      <Grid item xs={12} sm={6} className={`${classes.imageContainer} ${enhanced ? 'enhanced-image-container' : ''}`}>
        <div className={enhanced ? 'enhanced-image-wrapper' : ''}>
          <img src={imgSrc} alt={title} className={enhanced ? 'enhanced-section-image' : ''} />
          {enhanced && <div className="image-glow-effect"></div>}
        </div>
      </Grid>
    )}
    
    {enhanced && (
      <style jsx>{`
        .enhanced-section-grid {
          margin: 3rem 0 !important;
          padding: 2rem;
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .enhanced-section-grid:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(3, 135, 57, 0.15);
        }
        
        .enhanced-image-wrapper {
          position: relative;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        
        .enhanced-section-image {
          width: 100%;
          height: 350px;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        
        .enhanced-section-grid:hover .enhanced-section-image {
          transform: scale(1.05);
        }
        
        .image-glow-effect {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(3, 135, 57, 0.1) 0%, rgba(102, 223, 152, 0.1) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .enhanced-section-grid:hover .image-glow-effect {
          opacity: 1;
        }
        
        .enhanced-icon-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%);
          border-radius: 50%;
          margin-inline-end: 1rem;
          transition: transform 0.3s ease;
        }
        
        .enhanced-section-grid:hover .enhanced-icon-wrapper {
          transform: scale(1.1) rotate(10deg);
        }
        
        .enhanced-section-icon {
          color: white !important;
          font-size: 2rem !important;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }
        
        .enhanced-section-title {
          font-size: 2rem !important;
          font-weight: 700 !important;
          background: linear-gradient(135deg, var(--main-color) 0%, var(--third-color) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1.5rem !important;
        }
        
        .enhanced-section-text {
          font-size: 1.1rem !important;
          line-height: 1.8 !important;
          color: #4b5563 !important;
          text-align: justify !important;
        }
        
        @media (max-width: 968px) {
          .enhanced-section-grid {
            padding: 1.5rem;
            margin: 2rem 0 !important;
          }
          
          .enhanced-section-image {
            height: 250px;
          }
        }
      `}</style>
    )}
  </Grid>
);

Section.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  imageFirst: PropTypes.bool,
  imgSrc: PropTypes.string.isRequired,
  enhanced: PropTypes.bool,
};

Section.defaultProps = {
  imageFirst: false,
  enhanced: false,
};

export default Section;
