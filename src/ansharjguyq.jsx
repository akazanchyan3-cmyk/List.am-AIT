
import { useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// FAVORITES STORE
const useFavorites = create(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((item) => item !== id)
            : [...state.favorites, id],
        })),
    }),
    { name: "listam-jobs-favorites" }
  )
);

// JOB DATA
const jobs = [
  {
    id: 1,
    title: "Վաճառքի մասնագետ",
    company: "Առևտրային ընկերություն",
    salary: "200,000 - 300,000 ֏",
    location: "Երևան",
    category: "Վաճառք",
    schedule: "Ամբողջ դրույք",
    experience: "Առանց փորձի",
    date: "Այսօր",
  },
  {
    id: 2,
    title: "Գրաֆիկ դիզայներ",
    company: "Design Studio",
    salary: "250,000 - 400,000 ֏",
    location: "Երևան",
    category: "Դիզայն",
    schedule: "Ամբողջ դրույք",
    experience: "1-3 տարի",
    date: "Այսօր",
  },
  {
    id: 3,
    title: "Ծրագրավորող",
    company: "IT Company",
    salary: "400,000 - 700,000 ֏",
    location: "Երևան",
    category: "ՏՏ",
    schedule: "Հեռավար",
    experience: "1-3 տարի",
    date: "Երեկ",
  },
  {
    id: 4,
    title: "Հաշվապահ",
    company: "Business Group",
    salary: "220,000 - 350,000 ֏",
    location: "Աբովյան",
    category: "Ֆինանսներ",
    schedule: "Ամբողջ դրույք",
    experience: "3-5 տարի",
    date: "Երեկ",
  },
  {
    id: 5,
    title: "Օֆիս մենեջեր",
    company: "Service Center",
    salary: "180,000 - 250,000 ֏",
    location: "Երևան",
    category: "Վարչական աշխատանք",
    schedule: "Ամբողջ դրույք",
    experience: "Առանց փորձի",
    date: "Դեկտեմբերի 15",
  },
  {
    id: 6,
    title: "SMM մասնագետ",
    company: "Marketing Agency",
    salary: "200,000 - 350,000 ֏",
    location: "Երևան",
    category: "Մարքեթինգ",
    schedule: "Կես դրույք",
    experience: "1-3 տարի",
    date: "Դեկտեմբերի 14",
  },
  {
    id: 7,
    title: "Հաճախորդների սպասարկման մասնագետ",
    company: "Customer Service",
    salary: "170,000 - 250,000 ֏",
    location: "Գյումրի",
    category: "Սպասարկում",
    schedule: "Ամբողջ դրույք",
    experience: "Առանց փորձի",
    date: "Դեկտեմբերի 13",
  },
  {
    id: 8,
    title: "Մատուցող",
    company: "Restaurant",
    salary: "150,000 - 230,000 ֏",
    location: "Երևան",
    category: "Սպասարկում",
    schedule: "Կես դրույք",
    experience: "Առանց փորձի",
    date: "Դեկտեմբերի 12",
  },
];

const categories = [
  "Բոլորը",
  "Վաճառք",
  "ՏՏ",
  "Դիզայն",
  "Ֆինանսներ",
  "Մարքեթինգ",
  "Սպասարկում",
  "Վարչական աշխատանք",
];

export default function Ashxatanq() {
  const { favorites, toggleFavorite } = useFavorites();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Բոլորը");
  const [location, setLocation] = useState("Բոլոր մարզերը");
  const [schedule, setSchedule] = useState("Բոլորը");
  const [experience, setExperience] = useState("Բոլորը");
  const [showFavorites, setShowFavorites] = useState(false);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "Բոլորը" || job.category === category;

    const matchesLocation =
      location === "Բոլոր մարզերը" || job.location === location;

    const matchesSchedule =
      schedule === "Բոլորը" || job.schedule === schedule;

    const matchesExperience =
      experience === "Բոլորը" || job.experience === experience;

    const matchesFavorites =
      !showFavorites || favorites.includes(job.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLocation &&
      matchesSchedule &&
      matchesExperience &&
      matchesFavorites
    );
  });

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#333]">

      {/* HEADER */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-[1250px] mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">

          <div
            onClick={() => {
              setShowFavorites(false);
              setCategory("Բոլորը");
            }}
            className="text-3xl font-bold tracking-tight text-[#222] cursor-pointer"
          >
            list<span className="text-[#f36f21]">.am</span>
          </div>

          <div className="flex-1 max-w-xl flex items-center border border-gray-300 rounded-md overflow-hidden">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Որոնել աշխատանք..."
              className="w-full px-4 py-3 outline-none text-sm"
            />
            <button className="bg-[#f36f21] text-white px-5 py-3 hover:bg-orange-600">
              Որոնել
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className="relative text-2xl text-gray-600 hover:text-red-500"
              title="Ընտրված հայտարարություններ"
            >
              {showFavorites ? "♥" : "♡"}
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                  {favorites.length}
                </span>
              )}
            </button>

            <button className="bg-[#f36f21] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-600">
              Տեղադրել հայտարարություն
            </button>
          </div>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-[1250px] mx-auto px-4 py-3 flex flex-wrap gap-6 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-orange-500">Անշարժ գույք</span>
          <span className="cursor-pointer hover:text-orange-500">Տրանսպորտ</span>
          <span className="cursor-pointer hover:text-orange-500">Էլեկտրոնիկա</span>
          <span className="cursor-pointer text-[#f36f21] font-semibold">Աշխատանք</span>
          <span className="cursor-pointer hover:text-orange-500">Ծառայություններ</span>
          <span className="cursor-pointer hover:text-orange-500">Այլ</span>
        </div>
      </nav>

      <main className="max-w-[1250px] mx-auto px-4 py-6">

        {/* BREADCRUMB */}
        <div className="text-xs text-gray-500 mb-5">
          Գլխավոր էջ / Աշխատանք
        </div>

        {/* TITLE */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {showFavorites ? "Իմ ընտրված հայտարարությունները" : "Աշխատանք"}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {showFavorites
                ? "Քո պահպանած հայտարարությունները"
                : "Աշխատանքի հայտարարություններ Հայաստանում"}
            </p>
          </div>

          <div className="text-sm text-gray-500">
            Հայտարարություններ՝ <b>{filteredJobs.length}</b>
          </div>
        </div>

        {/* CATEGORY MENU */}
        {!showFavorites && (
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-5">
            <h2 className="font-semibold mb-3 text-sm">
              Աշխատանքի կատեգորիաներ
            </h2>

            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`px-4 py-2 rounded-md text-sm border transition ${
                    category === item
                      ? "bg-[#f36f21] text-white border-[#f36f21]"
                      : "bg-white text-gray-600 border-gray-200 hover:border-orange-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-5">

          {/* FILTERS */}
          {!showFavorites && (
            <aside className="bg-white border border-gray-200 rounded-lg p-5 h-fit">
              <div className="flex justify-between items-center mb-5">
                <h2 className="font-bold text-lg">Ֆիլտրեր</h2>
                <button
                  onClick={() => {
                    setCategory("Բոլորը");
                    setLocation("Բոլոր մարզերը");
                    setSchedule("Բոլորը");
                    setExperience("Բոլորը");
                    setSearch("");
                  }}
                  className="text-xs text-orange-500 hover:underline"
                >
                  Մաքրել
                </button>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  Տարածաշրջան
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none"
                >
                  <option>Բոլոր մարզերը</option>
                  <option>Երևան</option>
                  <option>Գյումրի</option>
                  <option>Աբովյան</option>
                </select>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  Աշխատանքային գրաֆիկ
                </label>
                <select
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none"
                >
                  <option>Բոլորը</option>
                  <option>Ամբողջ դրույք</option>
                  <option>Կես դրույք</option>
                  <option>Հեռավար</option>
                </select>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  Աշխատանքային փորձ
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none"
                >
                  <option>Բոլորը</option>
                  <option>Առանց փորձի</option>
                  <option>1-3 տարի</option>
                  <option>3-5 տարի</option>
                </select>
              </div>

              <div className="border-t pt-4 text-xs text-gray-500">
                Ընտրիր ֆիլտրերը՝ համապատասխան աշխատանքներ գտնելու համար։
              </div>
            </aside>
          )}

          {/* JOB LIST */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">
                {showFavorites ? "Ընտրված աշխատանքներ" : "Վերջին հայտարարությունները"}
              </h2>
              <span className="text-xs text-gray-500">
                {filteredJobs.length} արդյունք
              </span>
            </div>

            <div className="space-y-3">
              {filteredJobs.map((job) => {
                const isFavorite = favorites.includes(job.id);

                return (
                  <article
                    key={job.id}
                    className="bg-white border border-gray-200 rounded-lg p-5 hover:border-orange-300 hover:shadow-sm transition"
                  >
                    <div className="flex justify-between gap-4">

                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold text-[#28649b] hover:text-orange-500 cursor-pointer">
                          {job.title}
                        </h3>

                        <p className="text-sm text-gray-600 mt-1">
                          {job.company}
                        </p>

                        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-gray-500">
                          <span>📍 {job.location}</span>
                          <span>💼 {job.schedule}</span>
                          <span>◷ {job.experience}</span>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <span className="font-semibold text-gray-800 text-sm">
                            {job.salary}
                          </span>
                          <span className="text-xs text-gray-400">
                            {job.date}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleFavorite(job.id)}
                        className={`shrink-0 text-3xl transition ${
                          isFavorite
                            ? "text-red-500"
                            : "text-gray-300 hover:text-red-400"
                        }`}
                        title={isFavorite ? "Հեռացնել ընտրվածներից" : "Ավելացնել ընտրվածներում"}
                      >
                        {isFavorite ? "♥" : "♡"}
                      </button>
                    </div>

                    <div className="border-t border-gray-100 mt-4 pt-3 flex justify-between items-center">
                      <span className="text-xs text-gray-400">
                        {job.category}
                      </span>
                      <span className="text-xs text-[#28649b] cursor-pointer hover:underline">
                        Դիտել հայտարարությունը →
                      </span>
                    </div>
                  </article>
                );
              })}

              {filteredJobs.length === 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
                  <div className="text-5xl text-gray-300 mb-4">♡</div>
                  <h3 className="font-semibold text-lg text-gray-700">
                    {showFavorites
                      ? "Դեռ ընտրված հայտարարություններ չկան"
                      : "Հայտարարություններ չեն գտնվել"}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    {showFavorites
                      ? "Սեղմիր հայտարարությունների սրտիկներին՝ դրանք այստեղ պահպանելու համար։"
                      : "Փորձիր փոխել որոնման բառը կամ ֆիլտրերը։"}
                  </p>
                  {showFavorites && (
                    <button
                      onClick={() => setShowFavorites(false)}
                      className="mt-5 bg-[#f36f21] text-white px-5 py-2 rounded-md text-sm"
                    >
                      Վերադառնալ հայտարարություններին
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-[1250px] mx-auto px-4 py-7 flex flex-wrap justify-between gap-4 text-sm text-gray-500">
          <span className="font-bold text-xl text-gray-800">
            list<span className="text-[#f36f21]">.am</span>
          </span>
          <span>Աշխատանք Հայաստանում</span>
          <span>© List.am ոճով ուսումնական նախագիծ</span>
        </div>
      </footer>
    </div>
  );
}
