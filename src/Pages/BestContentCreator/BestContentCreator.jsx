import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";

const BestContentCreator = () => {
  const prizeNames = [
    "Most Engaging Content",
    "Innovative Storytelling",
    "Rising Creator Award"
  ];

  const winners = [
    {
      name: "Khalid Al-Dosari",
      description: "Created compelling video content that brought camel racing to new audiences"
    },
    {
      name: "Fatima Al-Otaibi",
      description: "Developed innovative digital campaigns showcasing racing heritage"
    },
    {
      name: "Mohammed Al-Harbi",
      description: "Emerging talent with fresh perspective on camel racing storytelling"
    }
  ];

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Best Content Creator")}
          subTitle={t("Recognizing excellence in digital content creation and camel racing storytelling")}
        />
      </div>
      
      <AwardTabs prizeNames={prizeNames}>
        <Winners prizeNames={prizeNames} winners={winners} />
        <TermsAndConditions />
      </AwardTabs>
    </Layout>
  )
}

export default BestContentCreator