export default function HeroSearch() {
  return (
    <section
      className="relative h-[420px] flex items-center justify-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1505761671935-60b3a7427bad)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Where Every Experience Counts
        </h1>
        <p className="mb-8 text-lg">Discover hand-picked holiday packages</p>

        <div className="bg-white rounded-full flex items-center max-w-xl mx-auto overflow-hidden">
          <input
            type="text"
            placeholder="Enter your dream destination"
            className="flex-1 px-6 py-4 outline-none text-black"
          />
          <button className="bg-orange-500 px-8 py-4 text-white font-semibold">
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
