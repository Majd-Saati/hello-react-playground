import React, { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FileText, Download, Shield, Users, Trophy, Gavel, Scale, BookOpen, AlertCircle, CheckCircle } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import EnhancedRegulationCard from "./EnhancedRegulationCard/EnhancedRegulationCard";
import "./EnhancedRegulations.css";

const EnhancedRegulations = () => {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 100]);
  
  const regulationsData = [
    {
      title: t("List of participants"),
      description: t("Complete directory of registered participants and their information"),
      downloadLink: "https://drive.google.com/file/d/183fajWsGGRvNJhW6kx9KevvnxceaoTq5/view?usp=sharing",
      icon: Users,
      color: "blue",
      category: t("Participants")
    },
    {
      title: t("List of fields"),
      description: t("Detailed information about competition venues and specifications"),
      downloadLink: "https://drive.google.com/file/d/1xC7SHw3pSOkPk01Kc3rbhB-rchr2hCO8/view?usp=sharing",
      icon: Trophy,
      color: "green",
      category: t("Venues")
    },
    {
      title: t("Race list"),
      description: t("Official schedule and details of all racing events"),
      downloadLink: "https://drive.google.com/file/d/1NHGEzTFtO2QGeG9HCWTk--an-H4k0oVc/view?usp=sharing",
      icon: Shield,
      color: "purple",
      category: t("Events")
    },
    {
      title: t("Code of Discipline and Ethics (Camels)"),
      description: t("Guidelines for ethical conduct and disciplinary procedures"),
      downloadLink: "https://drive.google.com/file/d/131tJ7jy8YC0cm236z1A2d_STjAOq83lV/view?usp=sharing",
      icon: Scale,
      color: "orange",
      category: t("Ethics")
    },
    {
      title: t("Appeal list (camels)"),
      description: t("Procedures and forms for filing appeals and complaints"),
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
        {/* Enhanced Hero Section */}
        <motion.div 
          className="regulations-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="hero-background"
            style={{ y }}
          >
            <div className="hero-patterns">
              <div className="pattern pattern-1"></div>
              <div className="pattern pattern-2"></div>
            </div>
            <div className="hero-shapes">
              <motion.div 
                className="shape shape-1"
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              ></motion.div>
              <motion.div 
                className="shape shape-2"
                animate={{ 
                  rotate: -360,
                  scale: [1, 0.9, 1]
                }}
                transition={{ 
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
              ></motion.div>
              <motion.div 
                className="shape shape-3"
                animate={{ 
                  y: [-10, 10, -10]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              ></motion.div>
            </div>
            <div className="floating-elements">
              <motion.div 
                className="floating-icon"
                animate={{ 
                  y: [-20, 20, -20],
                  rotate: [0, 10, 0]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <BookOpen size={32} />
              </motion.div>
              <motion.div 
                className="floating-icon floating-icon-2"
                animate={{ 
                  y: [20, -20, 20],
                  rotate: [0, -10, 0]
                }}
                transition={{ 
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Shield size={28} />
              </motion.div>
              <motion.div 
                className="floating-icon floating-icon-3"
                animate={{ 
                  y: [-15, 15, -15],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Scale size={30} />
              </motion.div>
            </div>
          </motion.div>
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
              >
                <FileText size={64} className="hero-icon" />
              </motion.div>
              <motion.h1 
                className="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                {t("Official Regulations")}
              </motion.h1>
              <motion.p 
                className="hero-subtitle"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                {t("Comprehensive documentation ensuring fair play, safety, and excellence in all competitions")}
              </motion.p>
              <motion.div 
                className="hero-stats"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                <div className="stat">
                  <CheckCircle size={20} />
                  <span>{t("Official Documents")}</span>
                </div>
                <div className="stat">
                  <Download size={20} />
                  <span>{t("Free Access")}</span>
                </div>
                <div className="stat">
                  <AlertCircle size={20} />
                  <span>{t("Regular Updates")}</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <div className="container">
          {/* Regulations Grid */}
          <section className="regulations-section">
            <motion.div 
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="section-title">{t("Download Official Documents")}</h2>
              <p className="section-subtitle">
                {t("Access all necessary documentation for participation and compliance")}
              </p>
            </motion.div>

            <div className="regulations-grid">
              {regulationsData.map((regulation, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                >
                  <EnhancedRegulationCard
                    title={regulation.title}
                    description={regulation.description}
                    downloadLink={regulation.downloadLink}
                    icon={regulation.icon}
                    color={regulation.color}
                    category={regulation.category}
                    t={t}
                  />
                </motion.div>
              ))}
            </div>
          </section>

          {/* Info Section */}
          <motion.section 
            className="info-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <div className="info-card">
              <div className="info-content">
                <h3 className="info-title">{t("Important Notice")}</h3>
                <p className="info-text">
                  {t("All participants must review and comply with the official regulations. Documents are regularly updated to ensure the highest standards of competition.")}
                </p>
                <div className="info-features">
                  <div className="feature">
                    <Download size={20} />
                    <span>{t("Free Downloads")}</span>
                  </div>
                  <div className="feature">
                    <Shield size={20} />
                    <span>{t("Official Documents")}</span>
                  </div>
                  <div className="feature">
                    <FileText size={20} />
                    <span>{t("Regular Updates")}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedRegulations;