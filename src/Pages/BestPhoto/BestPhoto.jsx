import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import { t } from "i18next";
import { Box } from "@mui/material";

const BestPhoto = () => {
  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Best Photo")}
          subTitle={t("Outstanding photography recognition")}
        />
      </div>
      <Box className="container" my={4}>
        <div>Coming Soon...</div>
      </Box>
    </Layout>
  )
}

export default BestPhoto