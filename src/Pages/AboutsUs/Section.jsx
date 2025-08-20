/* eslint-disable react/prop-types */
import React from "react";
import { Typography, Grid } from "@mui/material";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import classes from "./AboutsUsPage.module.css";

const Section = ({ icon: Icon, title, text, img, imageFirst = false, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ 
      duration: 0.8, 
      delay: index * 0.2,
      type: "spring",
      stiffness: 100
    }}
    viewport={{ once: true, margin: "-100px" }}
    className="enhanced-section-wrapper"
  >
    <Grid 
      container 
      my={4} 
      spacing={4} 
      className={`${classes.sectionContainer} enhanced-section-container`}
      sx={{ 
        direction: imageFirst ? 'row-reverse' : 'row',
        alignItems: 'center'
      }}
    >
      <Grid item xs={12} sm={6} className={`${classes.textContainer} enhanced-text-container`}>
        <motion.div
          initial={{ opacity: 0, x: imageFirst ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-content-wrapper"
        >
          <div className="enhanced-icon-title-wrapper">
            <motion.div 
              className="enhanced-icon-container"
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="icon-background"></div>
              <Icon className={`${classes.icon} enhanced-section-icon`} />
              <div className="icon-glow"></div>
            </motion.div>
            <Typography className={`${classes.title} enhanced-section-title`} variant="h3">
              <span className={classes.text}>{title}</span>
            </Typography>
          </div>
          <Typography variant="body1" className={`${classes.bodyText} enhanced-section-text`}>
            {text}
          </Typography>
        </motion.div>
      </Grid>
      
      <Grid item xs={12} sm={6} className={`${classes.imageContainer} enhanced-image-container`}>
        <motion.div
          initial={{ opacity: 0, x: imageFirst ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="image-wrapper-enhanced"
          whileHover={{ scale: 1.05 }}
        >
          <div className="image-container-enhanced">
            <img 
              src={img} 
              alt={title}
              className="enhanced-section-image"
            />
            <div className="image-overlay-enhanced"></div>
            <div className="image-border-glow"></div>
          </div>
        </motion.div>
      </Grid>
    </Grid>

    <style jsx>{`
      .enhanced-section-wrapper {
        margin: 4rem 0;
        position: relative;
      }

      .enhanced-section-wrapper::before {
        content: '';
        position: absolute;
        top: -2rem;
        left: -2rem;
        right: -2rem;
        bottom: -2rem;
        background: linear-gradient(135deg, rgba(3, 135, 57, 0.02) 0%, rgba(102, 223, 152, 0.02) 100%);
        border-radius: 30px;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: -1;
      }

      .enhanced-section-wrapper:hover::before {
        opacity: 1;
      }

      .enhanced-section-container {
        background: white;
        border-radius: 25px;
        padding: 3rem 2rem;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(3, 135, 57, 0.1);
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        position: relative;
        overflow: hidden;
      }

      .enhanced-section-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 5px;
        background: linear-gradient(90deg, var(--main-color), var(--third-color));
      }

      .enhanced-section-container:hover {
        transform: translateY(-8px);
        box-shadow: 0 25px 50px rgba(3, 135, 57, 0.15);
      }

      .text-content-wrapper {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .enhanced-icon-title-wrapper {
        display: flex;
        align-items: center;
        margin-bottom: 2rem;
        gap: 1.5rem;
      }

      .enhanced-icon-container {
        position: relative;
        width: 80px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      .icon-background {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, var(--main-color), var(--third-color));
        border-radius: 50%;
        z-index: 1;
      }

      .enhanced-section-icon {
        color: white !important;
        font-size: 2.5rem !important;
        position: relative;
        z-index: 2;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
      }

      .icon-glow {
        position: absolute;
        top: -5px;
        left: -5px;
        right: -5px;
        bottom: -5px;
        background: linear-gradient(135deg, var(--main-color), var(--third-color));
        border-radius: 50%;
        opacity: 0;
        filter: blur(10px);
        transition: opacity 0.3s ease;
        z-index: 0;
      }

      .enhanced-icon-container:hover .icon-glow {
        opacity: 0.6;
      }

      .enhanced-section-title {
        font-size: 2.2rem !important;
        font-weight: 800 !important;
        background: linear-gradient(135deg, var(--main-color), var(--third-color));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        line-height: 1.2 !important;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .enhanced-section-text {
        font-size: 1.15rem !important;
        line-height: 1.8 !important;
        color: #4b5563 !important;
        text-align: justify !important;
        font-weight: 500 !important;
        position: relative;
        padding-left: 1rem;
      }

      .enhanced-section-text::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: linear-gradient(135deg, var(--main-color), var(--third-color));
        border-radius: 2px;
        opacity: 0.7;
      }

      .image-wrapper-enhanced {
        width: 100%;
        height: 100%;
        min-height: 400px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .image-container-enhanced {
        position: relative;
        width: 100%;
        height: 400px;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
        transition: all 0.4s ease;
      }

      .enhanced-section-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.6s ease;
      }

      .image-container-enhanced:hover .enhanced-section-image {
        transform: scale(1.1);
      }

      .image-overlay-enhanced {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(3, 135, 57, 0.1) 0%, rgba(102, 223, 152, 0.1) 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .image-container-enhanced:hover .image-overlay-enhanced {
        opacity: 1;
      }

      .image-border-glow {
        position: absolute;
        top: -3px;
        left: -3px;
        right: -3px;
        bottom: -3px;
        background: linear-gradient(135deg, var(--main-color), var(--third-color));
        border-radius: 23px;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: -1;
      }

      .image-container-enhanced:hover .image-border-glow {
        opacity: 0.5;
      }

      @media (max-width: 960px) {
        .enhanced-icon-title-wrapper {
          flex-direction: column;
          text-align: center;
          gap: 1rem;
        }

        .enhanced-section-title {
          font-size: 1.8rem !important;
        }

        .enhanced-section-text {
          text-align: center !important;
          padding-left: 0;
        }

        .enhanced-section-text::before {
          display: none;
        }

        .image-container-enhanced {
          height: 300px;
        }

        .enhanced-section-container {
          padding: 2rem 1.5rem;
        }
      }
    `}</style>
  </motion.div>
);

Section.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  img: PropTypes.string.isRequired,
  imageFirst: PropTypes.bool,
  index: PropTypes.number,
};

export default Section;
