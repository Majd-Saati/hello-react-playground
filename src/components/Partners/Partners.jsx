import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X, ExternalLink, Award, Building } from 'lucide-react';
import styles from './Partners.module.css';
import Heading from '../Heading/Heading';

// Import partner logos and info images
import saudiaLogo from '../../assets/images/partners/saudia/logo.png';
import saudiaInfo from '../../assets/images/partners/saudia/info.png';
import aramcoLogo from '../../assets/images/partners/aramco/logo.png';
import aramcoInfo from '../../assets/images/partners/aramco/info.png';
import alrajhiLogo from '../../assets/images/partners/alrajhi/logo.png';
import alrajhiInfo from '../../assets/images/partners/alrajhi/info.png';
import stcLogo from '../../assets/images/partners/stc/logo.png';
import stcInfo from '../../assets/images/partners/stc/info.png';
import sabicLogo from '../../assets/images/partners/sabic/logo.png';
import sabicInfo from '../../assets/images/partners/sabic/info.png';
import neomLogo from '../../assets/images/partners/neom/logo.png';
import neomInfo from '../../assets/images/partners/neom/info.png';

// Partner data with actual imported images
const partnersData = [
  {
    id: 1,
    name: 'Saudi Arabian Airlines',
    logo: saudiaLogo,
    info: saudiaInfo,
    category: 'Aviation',
    description: 'Leading aviation partner supporting our events and initiatives'
  },
  {
    id: 2,
    name: 'Saudi Aramco',
    logo: aramcoLogo, 
    info: aramcoInfo,
    category: 'Energy',
    description: 'Strategic energy sector partnership for sustainable development'
  },
  {
    id: 3,
    name: 'Al Rajhi Bank',
    logo: alrajhiLogo,
    info: alrajhiInfo, 
    category: 'Banking',
    description: 'Financial services partner enabling our growth and expansion'
  },
  {
    id: 4,
    name: 'STC',
    logo: stcLogo,
    info: stcInfo,
    category: 'Telecommunications', 
    description: 'Technology and communications partner driving digital transformation'
  },
  {
    id: 5,
    name: 'SABIC',
    logo: sabicLogo,
    info: sabicInfo,
    category: 'Manufacturing',
    description: 'Industrial excellence partner in manufacturing and innovation'
  },
  {
    id: 6,
    name: 'NEOM',
    logo: neomLogo,
    info: neomInfo,
    category: 'Smart City',
    description: 'Future city development partner for vision 2030 initiatives'
  }
];

const Partners = () => {
  const { t } = useTranslation();
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (partner) => {
    setSelectedPartner(partner);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPartner(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section className={styles.partnersSection}>
      <div className="container">
        <Heading
          title={t("Our Strategic Partners")}
          subTitle={t("Building excellence through meaningful partnerships and collaboration")}
        />
        
        <motion.div 
          className={styles.partnersGrid}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {partnersData.map((partner, index) => (
            <motion.div
              key={partner.id}
              className={styles.partnerCard}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={styles.cardBackground}>
                <div className={styles.cardGradient}></div>
                <div className={styles.cardPattern}></div>
              </div>
              
              <div className={styles.cardContent}>
                <div className={styles.logoContainer}>
                  <img 
                    src={partner.logo} 
                    alt={`${partner.name} logo`}
                    className={styles.partnerLogo}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className={styles.logoBackground} style={{display: 'none'}}>
                    <Building size={32} className={styles.defaultLogo} />
                  </div>
                  <div className={styles.logoGlow}></div>
                </div>
                
                <div className={styles.partnerInfo}>
                  <h3 className={styles.partnerName}>{partner.name}</h3>
                  <span className={styles.partnerCategory}>{partner.category}</span>
                  <p className={styles.partnerDescription}>{partner.description}</p>
                </div>
                
                <motion.button
                  className={styles.viewInfoButton}
                  onClick={() => openModal(partner)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink size={16} />
                  <span>{t("View Details")}</span>
                </motion.button>
              </div>
              
              <div className={styles.cardDecoration}>
                <div className={styles.decorationLine}></div>
                <Award size={20} className={styles.decorationIcon} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Enhanced Modal */}
      <AnimatePresence>
        {isModalOpen && selectedPartner && (
          <motion.div
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className={styles.modalContainer}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalBackground}>
                <div className={styles.modalGradient}></div>
                <div className={styles.modalPattern}></div>
              </div>
              
              <div className={styles.modalHeader}>
                <img 
                  src={selectedPartner.logo} 
                  alt={`${selectedPartner.name} logo`}
                  className={styles.modalLogoImg}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className={styles.modalLogo} style={{display: 'none'}}>
                  <Building size={40} />
                </div>
                <div className={styles.modalTitle}>
                  <h2>{selectedPartner.name}</h2>
                  <span className={styles.modalCategory}>{selectedPartner.category}</span>
                </div>
                <motion.button
                  className={styles.closeButton}
                  onClick={closeModal}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={24} />
                </motion.button>
              </div>
              
              <div className={styles.modalContent}>
                <div className={styles.partnerImageContainer}>
                  <img 
                    src={selectedPartner.info} 
                    alt={`${selectedPartner.name} information`}
                    className={styles.partnerInfoImg}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className={styles.imagePlaceholder} style={{display: 'none'}}>
                    <Building size={80} />
                    <p>{t("Partner Information")}</p>
                    <span>{t("Detailed partnership information would be displayed here")}</span>
                  </div>
                </div>
                
                <div className={styles.partnerDetails}>
                  <p className={styles.detailDescription}>
                    {selectedPartner.description}
                  </p>
                  <div className={styles.partnerStats}>
                    <div className={styles.stat}>
                      <span className={styles.statNumber}>10+</span>
                      <span className={styles.statLabel}>{t("Years Partnership")}</span>
                    </div>
                    <div className={styles.stat}>
                      <span className={styles.statNumber}>50+</span>
                      <span className={styles.statLabel}>{t("Joint Projects")}</span>
                    </div>
                    <div className={styles.stat}>
                      <span className={styles.statNumber}>100%</span>
                      <span className={styles.statLabel}>{t("Success Rate")}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={styles.modalFooter}>
                <motion.button
                  className={styles.modalActionButton}
                  onClick={closeModal}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t("Close")}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Partners;