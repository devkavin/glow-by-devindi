import HeroSection from "@/components/home/HeroSection";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import BestSellers from "@/components/home/BestSellers";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import MoodSection from "@/components/home/MoodSection";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <BestSellers />
      <WhyChooseUs />
      <MoodSection />
      <Testimonials />
      <Newsletter />
    </>
  );
}

