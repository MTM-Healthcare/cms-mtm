import HeroSlideForm from "@/components/HeroSlideForm";

export default function NewHeroSlidePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tambah Hero Slide</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"><HeroSlideForm /></div>
    </div>
  );
}
