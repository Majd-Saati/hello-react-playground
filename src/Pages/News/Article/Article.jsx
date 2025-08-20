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
        {" "}
        <img
          className={classes.image}
          decoding="async"
          src={article.img}
          alt={article.title}
          onError={(e) => {
            console.error('Image failed to load:', article.img);
            e.target.style.display = 'none';
          }}
        />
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
