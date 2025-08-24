import React from 'react'
import Layout from "../../Layout/MainLayout";
import Heading from "../../components/Heading/Heading";
import AwardTabs from "../../components/Awards/AwardTabs";
import Winners from "../../components/Awards/Winners";
import TermsAndConditions from "../../components/Awards/TermsAndConditions";
import { t } from "i18next";

const BestMediaCoverage = () => {
  const prizeNames = [
    t("Excellence in Sports Journalism"),
    t("Outstanding Broadcasting"),
    t("Best Digital Coverage")
  ];

  const winners = [
    {
      name: t("Al-Riyadh Sports Network"),
      description: t("Comprehensive and professional coverage of the racing season")
    },
    {
      name: t("Desert Sports Media"),
      description: t("Exceptional live broadcasting and race commentary")
    },
    {
      name: t("Camel Racing Today"),
      description: t("Outstanding digital platform coverage and social media engagement")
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