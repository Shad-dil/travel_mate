export default function CategoryChips() {
  const categories = [
    "Easy Book",
    "Honeymoon",
    "Pilgrimage",
    "Luxury",
    "Adventure",
  ];

  return (
    <section className="-mt-8 relative z-20">
      <div className="bg-white rounded-full shadow-md px-6 py-4 max-w-4xl mx-auto flex justify-between gap-4 overflow-x-auto">
        {categories.map((cat) => (
          <span
            key={cat}
            className="whitespace-nowrap cursor-pointer text-sm font-medium hover:text-blue-600"
          >
            {cat}
          </span>
        ))}
      </div>
    </section>
  );
}
