import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./EnhancedDescription.css";

const EnhancedDescription = ({ textKey, delay = 0 }) => {
  const { t } = useTranslation();

  const handleReadMore = () => {
    alert(t(textKey));
  };

  return (
    <motion.div
      className="enhanced-description"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: delay,
        ease: "easeOut"
      }}
      viewport={{ once: true }}
    >
      <div className="description-content">
        <div className="description-line"></div>
        <p className="description-text">{t(textKey)}</p>
        <button 
          className="read-more-button"
          onClick={handleReadMore}
        >
          {t("Read more")}
        </button>
        <div className="description-glow"></div>
      </div>
    </motion.div>
  );
};

export default EnhancedDescription;