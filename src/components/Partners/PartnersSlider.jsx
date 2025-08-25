import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Building } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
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

const PartnersSlider = () => {
  const { t } = useTranslation();

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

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
          className="slider-container"
        >
          <Slider {...settings}>
            {partnersData.map((partner, index) => (
              <div key={partner.id} className="partner-slide-item">
                <motion.div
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
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSlider;