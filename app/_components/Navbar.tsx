export default function Navbar() {
  const tabs = ["Packages", "Contact Us", ""];

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-blue-600">TravelDemo</div>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {tabs.map((tab) => (
            <span key={tab} className="cursor-pointer hover:text-blue-600">
              {tab}
            </span>
          ))}
        </nav>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Login / Signup
        </button>
      </div>
    </header>
  );
}
