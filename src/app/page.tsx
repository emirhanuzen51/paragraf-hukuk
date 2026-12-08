import { Hero } from "@/components/hero";
import { AreaIndex, Closing, Insights, Manifesto, Method, MobileBar, Office, Principles, Roadmap, Team, Ticker } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Manifesto />
      <AreaIndex />
      <Roadmap />
      <Method />
      <Principles />
      <Office />
      <Team />
      <Insights />
      <Closing />
      <MobileBar />
    </>
  );
}
