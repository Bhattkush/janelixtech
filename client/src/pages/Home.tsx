import { Catalog } from "../components/site/Catalog";
import { Contact } from "../components/site/Contact";
import {
  About,
  Hero,
  Process,
  Services,
  TechStack,
  WhyChooseUs,
} from "../components/site/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Catalog kind="products" />
      <Catalog kind="portfolio" />
      <WhyChooseUs />
      <Process />
      <TechStack />
      <Contact />
    </>
  );
}
