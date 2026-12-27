import { Contact } from "../components/site/Contact";
import {
  About,
  EngagementModels,
  Hero,
  SecurityTrust,
  WhyChooseUs,
} from "../components/site/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <EngagementModels />
      <SecurityTrust />
      <Contact />
    </>
  );
}
