import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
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
        {/* Hero Section */}
        <motion.div 
          className="news-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-content">
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t("Latest News & Updates")}
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t("Stay informed with our comprehensive coverage of events, achievements, and developments")}
            </motion.p>
          </div>
          <div className="hero-decoration">
            <div className="decoration-circle"></div>
            <div className="decoration-circle-small"></div>
          </div>
        </motion.div>

        {/* News Grid */}
        <div className="container">
          <div className="news-grid">
            {transformedNews?.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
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
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedNews;