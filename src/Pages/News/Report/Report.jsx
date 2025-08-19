/* eslint-disable react/prop-types */
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import classes from "./Report.module.css";

// eslint-disable-next-line react/prop-types
const Report = ({
  id,
  key,
  image,
  title,
  description,
  date,
  content,
  author_name,
  file_blob,
  file_mime_type,
  file_name,
}) => {
  let article = {
    id,
    author_name,
    title,
    content,
    description,
    publish_date: date,
    file_blob,
    file_mime_type,
    file_name,
    img: image,
  };
  const { t } = useTranslation();

  return (
    <Link to={`/news/${id}`} state={{ article }} className={classes.cardLink}>
      <article className={classes.card}>
        <div className={classes.imageContainer}>
          <img
            src={image}
            alt={title}
            className={classes.image}
            loading="lazy"
          />
          <div className={classes.imageOverlay}>
            <span className={classes.newsLabel}>{t("NEWS")}</span>
          </div>
        </div>
        
        <div className={classes.content}>
          <div className={classes.contentMain}>
            <h2 className={classes.title}>{title}</h2>
            
            {description && (
              <p className={classes.description}>{description}</p>
            )}
            
            <p className={classes.excerpt}>
              {content.length > 200
                ? `${content.substring(0, 200)}...`
                : content}
            </p>
          </div>
          
          <div className={classes.footer}>
            <div className={classes.readMore}>
              <span>{t("Read More")}</span>
              <i className="fas fa-arrow-right"></i>
            </div>
            <time className={classes.date}>{date}</time>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default Report;