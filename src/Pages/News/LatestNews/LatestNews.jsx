import Heading from "../../../components/Heading/Heading";
import classes from "./LatestNews.module.css";
import { useTranslation } from "react-i18next";
import { dataAosDuration } from "../../../util/util";
import { Link } from "react-router-dom";
import nodatavector from "../../../assets/images/nodatavector.jpg";
import { Box } from "@mui/material";
// eslint-disable-next-line react/prop-types
const LatestNews = ({ latestNews }) => {
  const { t, i18n } = useTranslation();

  // eslint-disable-next-line react/prop-types
  const transformedLatestNews = latestNews?.items?.map((item) => {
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
        img: base64Image,
        imgUrl: item.img,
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
        img: base64Image,
        imgUrl: item.img,
      };
    }
  });

  return (
    <div className={classes.main}>
      <div className="container">
        <Heading
          title={t("Latest News")}
          subTitle={t("Stay Informed with Our Recent Updates")}
        />{" "}
        <div data-aos="fade-up" data-aos-duration={dataAosDuration}>
          <div className={classes.articles} id="articles">
            <div className={classes.container}>
              {transformedLatestNews?.map((article) => (
                <div className={classes.box} key={article.id}>
                   <Box>
                     <img
                       decoding="async"
                       src={article.imgUrl ? article.imgUrl : nodatavector}
                       alt={article.title}
                       style={{ 
                         marginBottom: "1em",
                         backgroundImage: !article.imgUrl || article.imgUrl.trim() === "" 
                           ? "linear-gradient(135deg, #e8f3f1 0%, #d4eeea 50%, #c0e8e1 100%)" 
                           : "none",
                         backgroundColor: !article.imgUrl || article.imgUrl.trim() === "" ? "#f0f4f8" : "transparent"
                       }}
                     />
                    <div className={classes.content}>
                      <h3>{article.title}</h3>
                      {/* <p>{article.description}</p> */}
                    </div>
                  </Box>
                  <Box>
                    <Link
                      to={`/news/${article.id}`}
                      state={{ article }}
                    // style={{ position: "absolute", bottom: 0 }}
                    >
                      <div
                        className={classes.info}
                      // onClick={() => getArticleDetails(article.id)}
                      >
                        {t("Read More")}

                        {i18n.language === "en" ? (
                          <i className="fas fa-long-arrow-alt-right"></i>
                        ) : (
                          <i className="fas fa-long-arrow-alt-left"></i>
                        )}
                      </div>
                    </Link>
                  </Box>
                </div>
              ))}
            </div>
          </div>
        </div>{" "}
      </div>
    </div>
  );
};

export default LatestNews;
