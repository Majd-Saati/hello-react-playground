import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import classes from "./Article.module.css"; // Import the CSS file
import Layout from "../../../Layout/MainLayout";
import { FiUser } from "react-icons/fi";
import { CgCalendarDates } from "react-icons/cg";
import { useEffect, useMemo } from "react";

const Article = () => {
  const { t } = useTranslation();
  const location = useLocation();
  
  // Memoize article to prevent unnecessary re-renders
  const article = useMemo(() => {
    return location.state?.article;
  }, [location.state?.article]);

  // Scroll to top only once when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Log only when article changes, not on every render
  useEffect(() => {
    if (article) {
      console.log("Article loaded:", article.id);
    }
  }, [article]);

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
        {" "}
        {article.img && (
          <img
            className={classes.image}
            src={article.img}
            alt={article.title}
            loading="eager"
            onLoad={() => console.log('Image loaded successfully')}
            onError={(e) => {
              console.error('Image failed to load:', article.img);
              e.target.src = '/placeholder-image.jpg';
            }}
          />
        )}
        <div className="container">
          <h1 className={classes.title}> {article.title}</h1>
          <div className={classes.infoHolder}>
            {/* <p className={classes.info}>
              {" "}
              <FiUser size={26} />
              {article.author_name}
            </p> */}
            <p className={classes.info}>
              {" "}
              <CgCalendarDates size={26} />
              {article.publish_date}
            </p>
          </div>

          <p className={classes.content}>{article.content}</p>
          {/* <p className={classes.description}>{article.description}</p> */}
        </div>
      </div>
    </Layout>
  );
};

export default Article;
