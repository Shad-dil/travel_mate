import Image from "next/image";

const destinations = [
  {
    name: "London",
    img: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383",
  },
  {
    name: "Kerala",
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3",
  },
  {
    name: "Bali",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada",
  },
  {
    name: "Switzerland",
    img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
  },
];

export default function DestinationGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-2">Top Trending Destinations</h2>
      <p className="text-gray-600 mb-10">
        Explore the hottest travel spots around the globe.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((d) => (
          <div
            key={d.name}
            className="rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <div className="relative h-56">
              <Image src={d.img} alt={d.name} fill className="object-cover" />
            </div>
            <div className="p-4 font-semibold text-lg">{d.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
