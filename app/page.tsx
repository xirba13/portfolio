import { loadPortfolio } from "@/lib/github";
import { siteConfig } from "@/site.config";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Activity } from "@/components/sections/Activity";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Timeline } from "@/components/sections/Timeline";
import { FunFacts } from "@/components/sections/FunFacts";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

/** Redraw the page from fresh GitHub data at most once an hour. */
export const revalidate = 3600;

export default async function Page() {
  const data = await loadPortfolio(siteConfig.username);

  return (
    <main id="main">
      <Hero data={data} />
      <About data={data} />
      <Activity data={data} />
      <Projects data={data} />
      <Stack data={data} />
      <Timeline data={data} />
      <FunFacts data={data} />
      <Contact data={data} />
      <Footer data={data} />
    </main>
  );
}
