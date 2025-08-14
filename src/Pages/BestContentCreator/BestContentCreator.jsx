import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import { t } from "i18next";
import { Box } from "@mui/material";

const BestContentCreator = () => {
  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Best Content Creator")}
          subTitle={t("Outstanding content creation recognition")}
        />
      </div>
      <Box className="container" my={4}>
        <div>Coming Soon...</div>
      </Box>
    </Layout>
  )
}

export default BestContentCreator