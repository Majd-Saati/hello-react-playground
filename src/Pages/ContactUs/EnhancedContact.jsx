import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import EnhancedInfoBox from "./EnhancedInfoBox/EnhancedInfoBox";
import Map from "../../components/Map/Map";
import EmailForm from "./EmailForm";
import { useSelector } from "react-redux";
import "./EnhancedContact.css";

const EnhancedContact = () => {
  const info = useSelector((state) => state.dataSlice.info);
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const contactInfo = [
    {
      title: isRTL ? info?.address?.title_bl : info?.address?.title?.toUpperCase(),
      desc: isRTL ? info?.address?.value_bl : info?.address?.value,
      icon: MapPin,
      color: "blue",
    },
    {
      title: isRTL ? info?.numbers?.title_bl : info?.numbers?.title.toUpperCase(),
      desc: info?.numbers?.value?.split(";"),
      icon: Phone,
      color: "green",
    },
    {
      title: t("EMAIL"),
      desc: "info@scrf.sa",
      icon: Mail,
      color: "purple",
    },
    {
      title: t("Business Hours"),
      desc: [t("Sunday - Thursday: 8:00 AM - 5:00 PM"), t("Friday - Saturday: Closed")],
      icon: Clock,
      color: "orange",
    },
  ];

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <Layout>
      <div className="enhanced-contact">
        {/* Hero Section */}
        <motion.div 
          className="contact-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-background">
            <div className="hero-pattern"></div>
          </div>
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <MessageCircle size={48} className="hero-icon" />
              <h1 className="hero-title">{t("Get In Touch")}</h1>
              <p className="hero-subtitle">
                {t("We're here to help you with any questions or concerns you may have")}
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="container">
          {/* Contact Info Grid */}
          <section className="contact-info-section">
            <motion.div 
              className="contact-info-grid"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                >
                  <EnhancedInfoBox
                    title={item.title}
                    desc={item.desc}
                    icon={item.icon}
                    color={item.color}
                  />
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Map and Contact Form Section */}
          <section className="contact-form-section">
            <div className="form-grid">
              <motion.div 
                className="map-container"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <div className="map-wrapper">
                  <h3 className="section-title">{t("Find Us")}</h3>
                  <Map />
                </div>
              </motion.div>

              <motion.div 
                className="form-container"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
              >
                <div className="form-wrapper">
                  <h3 className="section-title">{t("Send us a Message")}</h3>
                  <EmailForm />
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedContact;