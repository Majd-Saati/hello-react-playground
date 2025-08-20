import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import classes from "./Article.module.css";
import Layout from "../../../Layout/MainLayout";
import { CgCalendarDates } from "react-icons/cg";
import { useEffect, useMemo, useState, useCallback } from "react";

const Article = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [imageError, setImageError] = useState(false);
  
  // Memoize article to prevent unnecessary re-renders
  const article = useMemo(() => {
    return location.state?.article;
  }, [location.state?.article]);

  // Check if image source is valid
  const isValidImageSource = useCallback((src) => {
    if (!src) return false;
    if (src.includes('data:null') || src.includes('base64,null')) return false;
    if (src === 'null' || src === 'undefined') return false;
    return true;
  }, []);

  // Scroll to top only once when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Handle image error without causing re-renders
  const handleImageError = useCallback((e) => {
    console.error('Image failed to load:', article?.img);
    setImageError(true);
    e.target.style.display = 'none';
  }, [article?.img]);

  if (!article) {
    return (
      <Layout>
        <div className={classes.article}>
          <div className="container">
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              {t("Loading...")}
            </div>
          </div>
        </div>
      </Layout>
    );
  }
  return (
    <Layout>
      <div className={classes.article}>
        {isValidImageSource(article.img) && !imageError && (
          <img
            className={classes.image}
            src={article.img}
            alt={article.title}
            loading="eager"
            onError={handleImageError}
          />
        )}
        <div className="container">
          <h1 className={classes.title}>{article.title}</h1>
          <div className={classes.infoHolder}>
            <p className={classes.info}>
              <CgCalendarDates size={26} />
              {article.publish_date}
            </p>
          </div>
          <p className={classes.content}>{article.content}</p>
        </div>
      </div>
    </Layout>
  );
};

export default Article;
