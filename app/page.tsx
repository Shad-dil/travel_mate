import CategoryChips from "./_components/CategoryChips";
import DestinationGrid from "./_components/DestinationGrid";
import Footer from "./_components/Footer";
import HeroSearch from "./_components/HeroSearch";
import Navbar from "./_components/Navbar";

export default function Page() {
  return (
    <>
      <Navbar />
      <HeroSearch />
      <CategoryChips />
      <DestinationGrid />
      <Footer />
    </>
  );
}
