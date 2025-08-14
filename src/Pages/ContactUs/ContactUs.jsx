import { useTranslation } from "react-i18next";
import Heading from "../../components/Heading/Heading";
import Map from "../../components/Map/Map";
import styles from "./Contact.module.css";
import { Grid } from "@mui/material";
import InfoBox from "./InfoBox/InfoBox";

import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import Layout from "../../Layout/MainLayout";
import { dataAosDuration } from "../../util/util";
import EmailForm from "./EmailForm";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const ContactUs = () => {
  const info = useSelector((state) => state.dataSlice.info);
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const contactInfo = [
    {
      title: isRTL
        ? info?.address?.title_bl
        : info?.address?.title?.toUpperCase(),
      desc: isRTL ? info?.address?.value_bl : info?.address?.value,
      Icon: HomeOutlinedIcon,
    },
    {
      title: isRTL
        ? info?.numbers?.title_bl
        : info?.numbers?.title.toUpperCase(),
      desc: (
        <>
          <p>{info?.numbers?.value?.split(";")[0]}</p>
          <p>{info?.numbers?.value?.split(";")[1]}</p>
        </>
      ),
      Icon: PhoneOutlinedIcon,
    },
    {
      title: t("EMAIL"),
      desc: "info@scrf.sa",
      Icon: EmailOutlinedIcon,
    },
  ];
  useEffect(() => {
    window.scroll(0, 0)
  }, [])
  return (
    <Layout>
      <div className={styles.main}>
        <Heading
          title={t("Contact Us")}
          subTitle={t(
            "If you have any complaint or suggestion, you can contact us."
          )}
        />
        <div className="container">
          <Grid container spacing={3} my={3}>
            {contactInfo.map((el, index) => (
              <Grid
                key={index}
                className={styles.info}
                item
                xs={12}
                sm={4}
                data-aos="fade-down"
                data-aos-duration={dataAosDuration}
              >
                <InfoBox title={el.title} desc={el.desc} Icon={el.Icon} />
              </Grid>
            ))}
          </Grid>
          <div
            className="container"
            data-aos="fade-down"
            data-aos-duration={dataAosDuration}
          >
            <Grid container spacing={5} my={3}>
              <Grid item xs={12} sm={6}>
                <Map />
              </Grid>
              <Grid item xs={12} sm={6}>
                <EmailForm />
              </Grid>
            </Grid>
          </div>
        </div>{" "}
      </div>
    </Layout>
  );
};

export default ContactUs;
