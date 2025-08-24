import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import classes from "./Article.module.css";
import Layout from "../../../Layout/MainLayout";
import { CgCalendarDates } from "react-icons/cg";
import { useEffect, useMemo, useState, useCallback } from "react";

const Article = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  // Memoize article to prevent unnecessary re-renders
  const article = location.state?.article
console.log('article',article);

  // Scroll to top only once when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);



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
        {/* Back Button */}
        <div className={classes.backButtonContainer}>
          <button 
            className={classes.backButton}
            onClick={() => navigate(-1)}
            aria-label={t("Back to News")}
          >
            <ArrowLeft size={20} />
            <span>{t("Back")}</span>
          </button>
        </div>
        
        {
          <img
            className={classes.image}
            src={article.imgUrl ||article.img }
            alt={article.title}
            loading="eager"
          />
        }
        <div className="">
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
