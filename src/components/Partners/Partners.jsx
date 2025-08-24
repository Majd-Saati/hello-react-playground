import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Building } from 'lucide-react';
import styles from './Partners.module.css';
import Heading from '../Heading/Heading';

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


// Partner data with actual imported images
const partnersData = [
  {
    id: 1,
    name: 'STC',
    logo: stc_logo,
  },
  {
    id: 2,
    name: 'السعودي الهولندي',
    logo: sib_logo,
  },
  {
    id: 3,
    name: 'ينبع الصناعية',
    logo: gy_logo,
  },
  {
    id: 4,
    name: 'دلة الصحية',
    logo: dr_logo,
  },
  {
    id: 5,
    name: 'أولى الرياضة',
    logo: ola_logo,
  },
  {
    id: 6,
    name: 'نادي الهجن',
    logo: club_logo,
  },
  {
    id: 7,
    name: 'هيئة تطوير المدينة',
    logo: ihsa_logo,
  },
  {
    id: 8,
    name: 'هيئة الطيران المدني',
    logo: draea_logo,
  },
  {
    id: 9,
    name: 'ريادة',
    logo: riyda_logo,
  },
  {
    id: 10,
    name: 'التعليم والتدريب',
    logo: edu_logo,
  },
  {
    id: 11,
    name: 'عبدالله الفارس',
    logo: abd_logo,
  },
];

const Partners = () => {
  const { t } = useTranslation();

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
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 120
              }}
              viewport={{ once: true, margin: "-30px" }}
              whileHover={{
                y: -8,
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.12)"
              }}
            >
              <div className={styles.simpleCardContent}>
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
                  <div className={styles.logoBackground} style={{ display: 'none' }}>
                    <Building size={28} className={styles.defaultLogo} />
                  </div>
                </div>
                <h3 className={styles.partnerName}>{partner.name}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;