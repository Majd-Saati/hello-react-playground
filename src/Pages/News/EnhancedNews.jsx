import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, useScroll, useTransform } from "framer-motion";
import { Newspaper, Clock, User, Calendar, BookOpen, TrendingUp, Grid3X3, List, ArrowLeft } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import EnhancedReport from "./EnhancedReport/EnhancedReport";
import { useGetNewsMutation } from "../../redux/RtkSlices/newsSlice";
import useHeaders from "../../hooks/useHeaders";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";
import "./EnhancedNews.css";

const EnhancedNews = () => {
  const headers = useHeaders();
  const { t, i18n } = useTranslation();
  const [getNews, { data, isLoading }] = useGetNewsMutation();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 100]);
  const [viewMode, setViewMode] = React.useState('grid'); // 'grid' or 'horizontal'

  useEffect(() => {
    getNews({ headers: headers });
  }, []);

  const transformedNews = data?.items?.map((item) => {
    const base64Image = `data:${item.file_mime_type};base64,${item.file_blob}`;
    if (i18n.language === "en") {
      return {
        id: item.id,
        author_name: item.author_name,
        title: item.title,
        content: item.content,
        description: item.description,
        publish_date: item.publish_date,
        file_blob: item.file_blob,
        file_mime_type: item.file_mime_type,
        file_name: item.file_name,
        img: item.img,
      };
    } else {
      return {
        id: item.id,
        author_name: item.author_name,
        title: item.title_bl,
        content: item.content_bl,
        description: item.description_bl,
        publish_date: item.publish_date,
        file_blob: item.file_blob,
        file_mime_type: item.file_mime_type,
        file_name: item.file_name,
        img: item.img,
      };
    }
  });

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  if (isLoading) {
    return <LogoSpinner />;
  }

  return (
    <Layout>
      <div className="enhanced-news">
        {/* Enhanced Hero Section */}
        <motion.div 
          className="news-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="hero-background"
            style={{ y }}
          >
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
                className="floating-icon floating-icon-1"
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
                <TrendingUp size={28} />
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
                <Calendar size={30} />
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
                <Newspaper size={64} className="hero-icon" />
              </motion.div>
              <motion.h1 
                className="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                {t("Latest News & Updates")}
              </motion.h1>
              <motion.p 
                className="hero-subtitle"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                {t("Stay informed with our comprehensive coverage of events, achievements, and developments")}
              </motion.p>
              <motion.div 
                className="hero-stats"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                <div className="stat">
                  <Clock size={20} />
                  <span>{t("Real-time Updates")}</span>
                </div>
                <div className="stat">
                  <User size={20} />
                  <span>{t("Expert Coverage")}</span>
                </div>
                <div className="stat">
                  <Newspaper size={20} />
                  <span>{t("Official News")}</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* News Grid */}
        <div className="container">
          <motion.div 
            className="news-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="section-header">
              <h2 className="section-title">{t("Recent Articles")}</h2>
              <p className="section-subtitle">
                {t("Discover the latest stories and updates from our newsroom")}
              </p>
              
              {/* View Mode Switcher - Hidden on mobile */}
              <div className="view-mode-switcher hidden md:flex">
                <button
                  className={`mode-button ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-label={t("Grid View")}
                >
                  <Grid3X3 size={20} />
                  <span>{t("Grid")}</span>
                </button>
                <button
                  className={`mode-button ${viewMode === 'horizontal' ? 'active' : ''}`}
                  onClick={() => setViewMode('horizontal')}
                  aria-label={t("List View")}
                >
                  <List size={20} />
                  <span>{t("List")}</span>
                </button>
              </div>
            </div>
            <div className={`news-grid ${viewMode === 'horizontal' ? 'horizontal-view' : ''}`}>
              {transformedNews?.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className={viewMode === 'horizontal' ? 'horizontal-item' : ''}
                >
                  <EnhancedReport
                    id={article.id}
                    image={article.img}
                    title={article.title}
                    description={article.description}
                    date={article.publish_date}
                    content={article.content}
                    author_name={article.author_name}
                    file_blob={article.file_blob}
                    file_mime_type={article.file_mime_type}
                    file_name={article.file_name}
                    viewMode={viewMode}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedNews;