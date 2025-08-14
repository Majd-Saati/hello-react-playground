import React, { useEffect } from "react";
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import { Grid, Box } from "@mui/material";
import RegulationCard from "./RegulationCard";
import { useTranslation } from "react-i18next";

const Regulations = () => {
  const { t } = useTranslation();
  const regulationsData = [
    {
      title: t("List of participants"),

      downloadLink:
        "https://drive.google.com/file/d/183fajWsGGRvNJhW6kx9KevvnxceaoTq5/view?usp=sharing",
    },
    {
      title: t("List of fields"),
      downloadLink:
        "https://drive.google.com/file/d/1xC7SHw3pSOkPk01Kc3rbhB-rchr2hCO8/view?usp=sharing",
    },
    {
      title: t("Race list"),
      downloadLink:
        "https://drive.google.com/file/d/1NHGEzTFtO2QGeG9HCWTk--an-H4k0oVc/view?usp=sharing",
    },
    {
      title: t("Code of Discipline and Ethics (Camels)"),
      downloadLink:
        "https://drive.google.com/file/d/131tJ7jy8YC0cm236z1A2d_STjAOq83lV/view?usp=sharing",
    },
    {
      title: t("Appeal list (camels)"),
      downloadLink:
        "https://drive.google.com/file/d/1y_spX-aGJecnUO7XmEUCMNBsY4-lJRcC/view?usp=sharing",
    },
  ];
  useEffect(() => {
    window.scroll(0, 0)
  }, [])
  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Official Regulations")}
          subTitle={t("Ensuring fair play and safety for everyone")}
        />
      </div>
      <Box className="container" my={4}>
        <Grid
          container
          spacing={3}
          style={{ justifyContent: "center" }}
          justifyContent={"center"}
        >
          {regulationsData.map((regulation, index) => (
            <Grid
              item
              xs={12}
              sm={4}
              key={index}
              style={{ justifyContent: "center", display: "flex" }}
            >
              <RegulationCard
                title={regulation.title}
                downloadLink={regulation.downloadLink}
                t={t}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Layout>
  );
};

export default Regulations;
