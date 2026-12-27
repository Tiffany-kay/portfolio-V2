import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import LabChallenges from "@/components/LabChallenges";
import Contact from "@/components/Contact";
import Blog from "@/components/Blog";
import { ShimmerDivider } from "@/components/Shimmer";

export default function Home() {
  return (
    <Layout>
      <div id="hero" className="md:sticky md:top-0 md:z-0"><Hero /></div>
      <div className="relative z-10">
      <div id="about"><AboutMe /></div>
      <ShimmerDivider />
      <div id="skills"><Skills /></div>
      <ShimmerDivider />
      <div id="projects"><Projects /></div>
      <ShimmerDivider />
      <div id="labs"><LabChallenges /></div>
      <ShimmerDivider />
      <div id="contact"><Contact /></div>
      <ShimmerDivider />
      <div id="blog"><Blog /></div>
      </div>
    </Layout>
  );
}
