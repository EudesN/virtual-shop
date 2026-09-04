
import HomeSlider from "../../components/HomeSlider";
import FeaturesBar from "../../components/FeaturesBar";
import HomeCatSlider from "../../components/HomeCatSlider";
import ProductSection from "../../components/ProductSection";
import StudioPhilosophy from "../../components/StudioPhilosophy";
import PromoBanners from "../../components/PromoBanners";
import BrandSection from "../../components/BrandSection";
import Newsletter from "../../components/Newsletter";
import Footer from "../../components/Footer";

export const Home = () => {
  return (
    <div className="bg-cream min-h-screen">
      <HomeSlider />
      <FeaturesBar />
      <HomeCatSlider />
      <ProductSection 
        title="Mais Desejados da Temporada" 
        subtitle="Peças icônicas e silhuetas com maior procura no atelier" 
      />
      <StudioPhilosophy />
      <PromoBanners />
      <ProductSection 
        title="Novas Adições '26" 
        subtitle="Lançamentos exclusivos em tiragem limitada" 
        showCategories={false}
      />
      <BrandSection />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Home;