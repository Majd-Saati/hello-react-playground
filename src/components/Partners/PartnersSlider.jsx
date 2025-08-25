import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Building, ChevronLeft, ChevronRight } from 'lucide-react';
import Carousel from 'react-material-ui-carousel';
import { Paper, Box } from '@mui/material';
import './PartnersSlider.css';

// Import partner logos
import stc_logo from '../../assets/images/Partnerships/1/stc_logo.svg';
import sib_logo from '../../assets/images/Partnerships/2/sib_logo.svg';
import gy_logo from '../../assets/images/Partnerships/3/gy_logo.svg';
import dr_logo from '../../assets/images/Partnerships/4/dr_logo.svg';
import ola_logo from '../../assets/images/Partnerships/5/ola_logo.svg';
import club_logo from '../../assets/images/Partnerships/6/club_logo.png';
import ihsa_logo from '../../assets/images/Partnerships/7/ihsa_logo.png';
import draea_logo from '../../assets/images/Partnerships/8/draea_logo.svg';
import riyda_logo from '../../assets/images/Partnerships/9/riyda_logo.svg';
import edu_logo from '../../assets/images/Partnerships/10/edu_logo.svg';
import abd_logo from '../../assets/images/Partnerships/11/abd_logo.png';

const partnersData = [
  { id: 1, name: 'STC', logo: stc_logo },
  { id: 2, name: 'السعودي الهولندي', logo: sib_logo },
  { id: 3, name: 'ينبع الصناعية', logo: gy_logo },
  { id: 4, name: 'دلة الصحية', logo: dr_logo },
  { id: 5, name: 'أولى الرياضة', logo: ola_logo },
  { id: 6, name: 'نادي الهجن', logo: club_logo },
  { id: 7, name: 'هيئة تطوير المدينة', logo: ihsa_logo },
  { id: 8, name: 'هيئة الطيران المدني', logo: draea_logo },
  { id: 9, name: 'ريادة', logo: riyda_logo },
  { id: 10, name: 'التعليم والتدريب', logo: edu_logo },
  { id: 11, name: 'عبدالله الفارس', logo: abd_logo },
];

// Group partners into slides of 4
const chunkArray = (array, size) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

const PartnersSlider = () => {
  const { t } = useTranslation();
  const partnerSlides = chunkArray(partnersData, 4);

  const PartnerSlide = ({ partners }) => (
    <Paper className="partner-slide" elevation={0}>
      <div className="partners-grid-slide">
        {partners.map((partner, index) => (
          <motion.div
            key={partner.id}
            className="partner-card-slider"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
              y: -8,
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
            }}
          >
            <div className="logo-container-slider">
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="partner-logo-slider"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="logo-fallback" style={{ display: 'none' }}>
                <Building size={28} />
              </div>
            </div>
            <h3 className="partner-name-slider">{partner.name}</h3>
          </motion.div>
        ))}
      </div>
    </Paper>
  );

  return (
    <section className="partners-slider-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="partners-title">{t("Our Strategic Partners")}</h2>
          <p className="partners-subtitle">
            {t("Building excellence through meaningful partnerships and collaboration")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Carousel
            className="partners-carousel"
            autoPlay={true}
            interval={4000}
            animation="slide"
            indicators={true}
            navButtonsAlwaysVisible={true}
            cycleNavigation={true}
            navButtonsWrapperProps={{
              className: 'carousel-nav-wrapper'
            }}
            indicatorIconButtonProps={{
              className: 'carousel-indicator'
            }}
            activeIndicatorIconButtonProps={{
              className: 'carousel-indicator active'
            }}
            NextIcon={<ChevronRight size={24} />}
            PrevIcon={<ChevronLeft size={24} />}
            navButtonsProps={{
              className: 'carousel-nav-button'
            }}
          >
            {partnerSlides.map((partners, index) => (
              <PartnerSlide key={index} partners={partners} />
            ))}
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSlider;