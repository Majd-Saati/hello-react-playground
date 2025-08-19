import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import classes from "./Article.module.css"; // Import the CSS file
import Layout from "../../../Layout/MainLayout";
import { FiUser } from "react-icons/fi";
import { CgCalendarDates } from "react-icons/cg";
import { useEffect } from "react";

const Article = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const { article } = location.state || {};
  console.log("article", article);

  if (!article) {
    return <div>{t("Loading...")}</div>;
  }
  useEffect(() => {
    window.scroll(0, 0)
  }, [])
  return (
    <Layout>
      <div className={classes.article}>
        <div className="container">
          <article className={classes.articleContainer}>
            <img
              className={classes.image}
              decoding="async"
              src={article.img}
              alt={article.title}
              loading="lazy"
            />
            
            <div className={classes.contentBody}>
              <h1 className={classes.title}>{article.title}</h1>
              
              <div className={classes.infoHolder}>
                {article.author_name && (
                  <div className={classes.info}>
                    <FiUser size={20} />
                    <span>{article.author_name}</span>
                  </div>
                )}
                <div className={classes.info}>
                  <CgCalendarDates size={20} />
                  <span>{article.publish_date}</span>
                </div>
              </div>

              <div className={classes.content}>
                {article.content}
              </div>
              
              {article.description && (
                <div className={classes.description}>
                  {article.description}
                </div>
              )}
            </div>
          </article>
        </div>
      </div>
    </Layout>
  );
};

export default Article;
