// News.js
import Heading from "../../components/Heading/Heading";
import { useTranslation } from "react-i18next";
import Report from "./Report/Report";
import reportImg from "../../assets/images/bg.webp";
import Layout from "../../Layout/MainLayout";
import styles from "./News.module.css";
import { useGetNewsMutation } from "../../redux/RtkSlices/newsSlice";
import { useEffect } from "react";
import useHeaders from "../../hooks/useHeaders";
import LogoSpinner from "../../components/LogoSpinner/LogoSpinner";

const News = () => {
  const headers = useHeaders();
  const { t, i18n } = useTranslation();
  const [getNews, { data, isLoading }] = useGetNewsMutation();
  useEffect(() => {
    getNews({ headers: headers });
  }, []);
  console.log('data?.items', data?.items);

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
    window.scroll(0, 0)
  }, [])
  return (
    <>
      {isLoading ? (
        <LogoSpinner />
      ) : (
        <Layout>
          <div className={styles.main}>
            <Heading
              title={t("News")}
              subTitle={t(
                "Stay updated with the latest happenings and developments."
              )}
            />

            <div className="container">
              {transformedNews?.map((article) => (
                <Report
                  id={article.id}
                  key={article.id}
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
              ))}
            </div>
          </div>
        </Layout>
      )}
    </>
  );
};

export default News;
