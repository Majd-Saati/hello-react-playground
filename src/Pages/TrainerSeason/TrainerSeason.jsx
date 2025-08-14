import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import { t } from "i18next";
import { Box } from "@mui/material";

const TrainerSeason = () => {
  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Trainer of the Season")}
          subTitle={t("Outstanding trainers recognition by season")}
        />
      </div>
      <Box className="container" my={4}>
        <div>Coming Soon...</div>
      </Box>
    </Layout>
  )
}

export default TrainerSeason