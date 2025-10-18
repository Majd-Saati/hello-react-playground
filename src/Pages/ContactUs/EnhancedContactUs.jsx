import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import Map from "../../components/Map/Map";
import EnhancedInfoBox from "./EnhancedInfoBox/EnhancedInfoBox";
import EnhancedEmailForm from "./EnhancedEmailForm";
import "./EnhancedContactUs.css";

const EnhancedContactUs = () => {
  const { t, i18n } = useTranslation();
  const info = useSelector((state) => state.dataSlice.info);

  const isRTL = i18n.language === "ar";

  const contactInfo = [
    {
      title: isRTL ? info?.address?.title_bl : info?.address?.title?.toUpperCase(),
      desc: isRTL ? info?.address?.value_bl : info?.address?.value,
      icon: MapPin,
      color: "blue",
    },
    {
      title: isRTL ? info?.numbers?.title_bl : info?.numbers?.title?.toUpperCase(),
      desc: [
        info?.numbers?.value?.split(";")[0],
        info?.numbers?.value?.split(";")[1]
      ].filter(Boolean),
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
      desc: [
        t("Sunday - Thursday: 8:00 AM - 4:00 PM"),
        t("Friday - Saturday: Closed")
      ],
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
        <section className="contact-hero">
          <div className="hero-background">
            <div className="hero-pattern"></div>
          </div>

          <div className="hero-content">
            <MessageCircle size={80} className="hero-icon" />
            <h1 className="hero-title">{t("Contact Us")}</h1>
            <p className="hero-subtitle">
              {t("If you have any complaint or suggestion, you can contact us.")}
            </p>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="contact-info-section">
          <div className="container">
            <motion.div
              className="contact-info-grid"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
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
          </div>
        </section>

        {/* Map and Form Section */}
        <section className="contact-form-section">
          <div className="container">
            <div className="form-grid">
              <div className="map-container">
                <div className="map-wrapper">
                  <h3 className="section-title">{t("Our Location")}</h3>
                  <Map />
                </div>
              </div>

              <div className="form-container">
                <div className="form-wrapper">
                  <h3 className="section-title">{t("Send us a Message")}</h3>
                  <EnhancedEmailForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default EnhancedContactUs;