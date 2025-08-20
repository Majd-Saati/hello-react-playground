import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Calendar, User, ArrowRight } from "lucide-react";
import "./EnhancedReport.css";

const EnhancedReport = ({
  id,
  image,
  title,
  description,
  date,
  content,
  author_name,
  file_blob,
  file_mime_type,
  file_name,
  viewMode = 'grid',
}) => {
  const { t } = useTranslation();
  
  const article = {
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

  return (
    <Link to={`/news/${id}`} state={{ article }} className="report-link">
      <article className={`enhanced-report ${viewMode === 'horizontal' ? 'horizontal-layout' : ''}`}>
        <div className="report-image-container">
          <img 
            src={image || '/api/placeholder/400/250'} 
            alt={title}
            className="report-image"
            loading="lazy"
          />
          <div className="image-overlay">
            <div className="news-badge">
              {t("NEWS")}
            </div>
          </div>
        </div>
        
        <div className="report-content">
          <div className="content-main">
            <h3 className="report-title">{title}</h3>
            <p className="report-description">{description}</p>
            
            {content && viewMode === 'horizontal' && (
              <p className="report-excerpt">
                {content.length > 200 
                  ? `${content.substring(0, 200)}...` 
                  : content
                }
              </p>
            )}
            
            {content && viewMode === 'grid' && (
              <p className="report-excerpt">
                {content.length > 120 
                  ? `${content.substring(0, 120)}...` 
                  : content
                }
              </p>
            )}
          </div>
          
          <div className="report-footer">
            <div className="report-meta">
              <div className="meta-item">
                <Calendar size={16} />
                <span>{date}</span>
              </div>
              {author_name && (
                <div className="meta-item">
                  <User size={16} />
                  <span>{author_name}</span>
                </div>
              )}
            </div>
            
            <div className="read-more">
              <span>{t("Read More")}</span>
              <ArrowRight size={18} className="arrow-icon" />
            </div>
          </div>
        </div>
        
        <div className="report-hover-effect"></div>
      </article>
    </Link>
  );
};

export default EnhancedReport;