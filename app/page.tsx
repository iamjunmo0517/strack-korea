import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import BrandStory from "@/components/BrandStory";
import TechnicalSupport from "@/components/TechnicalSupport";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <BrandStory />
        <TechnicalSupport />
      </main>
      <Footer />
    </>
  );
}
