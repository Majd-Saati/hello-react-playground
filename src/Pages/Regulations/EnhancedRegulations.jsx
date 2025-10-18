import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FileText, Users, Scale, Gavel, List, MapPin, Calendar } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import EnhancedRegulationCard from "./EnhancedRegulationCard/EnhancedRegulationCard";
import "./EnhancedRegulations.css";

const EnhancedRegulations = () => {
  const { t } = useTranslation();

  const regulationsData = [
    {
      title: t("List of participants"),
      downloadLink: "https://drive.google.com/file/d/183fajWsGGRvNJhW6kx9KevvnxceaoTq5/view?usp=sharing",
      icon: Users,
      color: "blue",
      category: t("Participants")
    },
    {
      title: t("List of fields"),
      downloadLink: "https://drive.google.com/file/d/1xC7SHw3pSOkPk01Kc3rbhB-rchr2hCO8/view?usp=sharing",
      icon: MapPin,
      color: "green",
      category: t("Venues")
    },
    {
      title: t("Race list"),
      downloadLink: "https://drive.google.com/file/d/1NHGEzTFtO2QGeG9HCWTk--an-H4k0oVc/view?usp=sharing",
      icon: Calendar,
      color: "purple",
      category: t("Events")
    },
    {
      title: t("Code of Discipline and Ethics (Camels)"),
      downloadLink: "https://drive.google.com/file/d/131tJ7jy8YC0cm236z1A2d_STjAOq83lV/view?usp=sharing",
      icon: Scale,
      color: "orange",
      category: t("Ethics")
    },
    {
      title: t("Appeal list (camels)"),
      downloadLink: "https://drive.google.com/file/d/1y_spX-aGJecnUO7XmEUCMNBsY4-lJRcC/view?usp=sharing",
      icon: Gavel,
      color: "red",
      category: t("Appeals")
    },
  ];

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <Layout>
      <div className="enhanced-regulations">
        <motion.div
          className="regulations-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-background">
            <div className="hero-shapes">
              <div className="shape shape-1"></div>
              <div className="shape shape-2"></div>
              <div className="shape shape-3"></div>
            </div>
          </div>
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <FileText size={64} className="hero-icon" />
              <h1 className="hero-title">{t("regulation_page_title")}</h1>
              <p className="hero-subtitle">{t("regulation_page_subtitle")}</p>
            </motion.div>
          </div>
        </motion.div>

        <div className="container">
          <section className="regulations-section">
            <div className="regulations-grid">
              {regulationsData.map((regulation, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <EnhancedRegulationCard
                    title={regulation.title}
                    downloadLink={regulation.downloadLink}
                    icon={regulation.icon}
                    color={regulation.color}
                    t={t}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedRegulations;