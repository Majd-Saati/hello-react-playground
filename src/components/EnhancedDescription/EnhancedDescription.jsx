import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./EnhancedDescription.css";
import { useLocation } from "react-router-dom";

const EnhancedDescription = ({ textKey, delay = 0 }) => {
  const { t } = useTranslation();
  const location = useLocation()
  console.log('c', location);

  const handleReadMore = () => {
    const links = {
      "/trainer-of-the-season": "https://drive.google.com/file/d/1XBdz2BxUSUQ8IyRWs8URcdDM9HMwCRr8/view?usp=sharing",
      "/camel-of-the-season": "https://drive.google.com/file/d/1Q9bZ2erw3MaQGzyISB2PfIVrOwNlZ4vV/view?usp=sharing",
      "/Sword-of-points": "https://drive.google.com/file/d/1phMDJAsjtV_vTNMsFI2Ct0zvhxlQi38d/view?usp=sharing",
    };

    const link = links[location.pathname];
    if (link) window.open(link, "_blank");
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