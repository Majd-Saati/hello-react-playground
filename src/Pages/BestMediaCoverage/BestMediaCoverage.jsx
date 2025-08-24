import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";

const BestMediaCoverage = () => {
  const prizeNames = [
    "Excellence in Sports Journalism",
    "Outstanding Broadcasting",
    "Best Digital Coverage"
  ];

  const winners = [
    {
      name: "Al-Riyadh Sports Network",
      description: "Comprehensive and professional coverage of the racing season"
    },
    {
      name: "Desert Sports Media",
      description: "Exceptional live broadcasting and race commentary"
    },
    {
      name: "Camel Racing Today",
      description: "Outstanding digital platform coverage and social media engagement"
    }
  ];

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <Heading
          title={t("Best Media Coverage")}
          subTitle={t("Honoring exceptional journalism and media excellence in camel racing coverage")}
        />
      </div>
      
      <AwardTabs prizeNames={prizeNames}>
        <Winners prizeNames={prizeNames} winners={winners} />
        <TermsAndConditions />
      </AwardTabs>
    </Layout>
  )
}

export default BestMediaCoverage