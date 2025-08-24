import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";

const BestPhoto = () => {
  const prizeNames = [
    t("Best Artistic Composition"),
    t("Outstanding Technical Excellence"), 
    t("Creative Photography Award")
  ];

  const winners = [
    {
      name: t("Ahmed Al-Rashid"),
      description: t("Captured stunning camel portraits with exceptional lighting and composition")
    },
    {
      name: t("Sara Al-Mansouri"), 
      description: t("Demonstrated remarkable technical skill in action photography")
    },
    {
      name: t("Omar Al-Zahrani"),
      description: t("Showed creative vision in documenting racing moments")
    }
  ];

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Best Photo")}
          subTitle={t("Outstanding photography recognition celebrating the art of camel racing documentation")}
        />
      </div>
      
      <AwardTabs prizeNames={prizeNames}>
        <Winners prizeNames={prizeNames} winners={winners} />
        <TermsAndConditions />
      </AwardTabs>
    </Layout>
  )
}

export default BestPhoto