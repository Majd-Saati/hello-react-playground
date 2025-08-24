import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";

const BestPhoto = () => {
  const prizeNames = [
    "Best Artistic Composition",
    "Outstanding Technical Excellence", 
    "Creative Photography Award"
  ];

  const winners = [
    {
      name: "Ahmed Al-Rashid",
      description: "Captured stunning camel portraits with exceptional lighting and composition"
    },
    {
      name: "Sara Al-Mansouri", 
      description: "Demonstrated remarkable technical skill in action photography"
    },
    {
      name: "Omar Al-Zahrani",
      description: "Showed creative vision in documenting racing moments"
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