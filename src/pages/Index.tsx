import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Projects from "@/components/home/Projects";
import Offers from "@/components/home/Offers";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Services />
      <Projects />
      <Offers />
    </Layout>
  );
};

export default Index;
