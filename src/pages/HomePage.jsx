import HeroSlider from "../components/HeroSlider";
import EditorsPick from "../components/EditorsPick";
import BestsellerProducts from "../components/BestsellerProducts";
import ProductSlider from "../components/ProductSlider";
import NeuralUniverse from "../components/NeuralUniverse";
import FeaturedPosts from "../components/FeaturedPosts";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <HeroSlider />
      <EditorsPick />
      <BestsellerProducts />
      <ProductSlider />
      <NeuralUniverse />
      <FeaturedPosts />
    </main>
  );
}
