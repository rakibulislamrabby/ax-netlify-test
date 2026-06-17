import { Brands } from "@/components/Brands";
import { Integrations } from "@/components/Integrations";
import "./home-logos-band.css";
import {
  HomeCompare,
  HomeCta,
  HomeHero,
  HomeHowItWorks,
  HomeLayers,
  HomeMetrics,
  HomeProblem,
  HomeTestimonials,
  Services,
} from "./sections";
import { HomeFaq } from "./HomeFaq";

export function HomePageContent() {
  return (
    <>
      <HomeHero />
      <div className="home-logos-band">
        <Brands />
        <Integrations />
      </div>
      <HomeProblem />
      <HomeCompare />
      <HomeLayers />
      <HomeHowItWorks />
      <HomeTestimonials />
      <Services />
      <HomeMetrics />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
