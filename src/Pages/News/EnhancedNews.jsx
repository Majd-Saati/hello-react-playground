import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Newspaper, Grid3x3, List } from "lucide-react";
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
  const [viewMode, setViewMode] = useState('grid');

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
        <div className="news-hero">
          <div className="hero-background">
            <div className="hero-shapes"></div>
          </div>
          <div className="hero-content">
            <Newspaper size={64} className="hero-icon" />
            <h1 className="hero-title">{t("Latest News & Updates")}</h1>
            <p className="hero-subtitle">{t("news_page_subtitle")}</p>
          </div>
        </div>

        {/* News Grid */}
        <div className="container">
          <div className="news-section">
            <div className="section-header">
              <div className="view-mode-switcher">
                <button
                  className={`mode-button ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3x3 size={20} />
                  <span>{t('Grid View')}</span>
                </button>
                <button
                  className={`mode-button ${viewMode === 'horizontal' ? 'active' : ''}`}
                  onClick={() => setViewMode('horizontal')}
                >
                  <List size={20} />
                  <span>{t('List View')}</span>
                </button>
              </div>
            </div>
            <div className={`news-grid ${viewMode === 'horizontal' ? 'horizontal-view' : ''}`}>
              {transformedNews?.map((article) => (
                <EnhancedReport
                  key={article.id}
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
                  isHorizontal={viewMode === 'horizontal'}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EnhancedNews;