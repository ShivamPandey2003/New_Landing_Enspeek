import Changelog from "@/components/ChangeLog";
import React from "react";
import Section from "@/components/section";

const HTU = () => {
  return (
     <Section
          title="use case"
          subtitle="How you can use us"
          description="Your goals, our AI-driven design"
          className="bg-white"
        >
        <Changelog />
        </Section>
  );
};

export default HTU;
