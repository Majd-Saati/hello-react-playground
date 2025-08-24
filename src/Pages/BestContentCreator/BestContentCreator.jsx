import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";

const BestContentCreator = () => {
  const prizeNames = [
    t("Most Engaging Content"),
    t("Innovative Storytelling"),
    t("Rising Creator Award")
  ];

  const winners = [
    {
      name: t("Khalid Al-Dosari"),
      description: t("Created compelling video content that brought camel racing to new audiences")
    },
    {
      name: t("Fatima Al-Otaibi"),
      description: t("Developed innovative digital campaigns showcasing racing heritage")
    },
    {
      name: t("Mohammed Al-Harbi"),
      description: t("Emerging talent with fresh perspective on camel racing storytelling")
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