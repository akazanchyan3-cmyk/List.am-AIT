
import React, { useState } from "react";

const Icon = {
  Search: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  ),

  Heart: ({ filled }) => (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  ),
};

const brands = [
  ["Mercedes-Benz", "https://cdn.simpleicons.org/mercedesbenz/000000"],
  ["Toyota", "https://cdn.simpleicons.org/toyota/000000"],
  ["BMW", "https://cdn.simpleicons.org/bmw/000000"],
  ["Tesla", "https://cdn.simpleicons.org/tesla/000000"],
  ["Hyundai", "https://cdn.simpleicons.org/hyundai/000000"],
  ["Honda", "https://cdn.simpleicons.org/honda/000000"],
  ["Nissan", "https://cdn.simpleicons.org/nissan/000000"],
  ["Audi", "https://cdn.simpleicons.org/audi/000000"],
];

const cars = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800",
    price: "$51,000",
    name: "Maserati Grecale, 2.0 լ, լիաքարշ, 2023 թ.",
    details: "2023 թ., 17,000 կմ, Բենզին",
    location: "Կենտրոն",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    price: "$29,000",
    name: "BMW X6, 4.4 լ, լիաքարշ, 2016 թ.",
    details: "2016 թ., 122,000 կմ, Բենզին",
    location: "Արաբկիր",
    badge: "Շտապ",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
    price: "$14,800",
    name: "Mazda CX-5, 2.5 լ, լիաքարշ, 2018 թ.",
    details: "2018 թ., 85,000 մղոն, Բենզին, Sport",
    location: "Երևան",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800",
    price: "$21,000",
    name: "Arcfox Alpha T, Էլեկտրական, 2023 թ.",
    details: "2023 թ., 81,000 կմ, Էլեկտրական",
    location: "Կենտրոն",
    badge: "Գինը սակարկելի",
  },
];

const services = [
  {
    name: "Բեռնափոխադրում",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=500",
  },
  {
    name: "Ավտովարձույթ",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500",
  },
  {
    name: "Վարորդներ",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500",
  },
  {
    name: "Վերանորոգում",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500",
  },
  {
    name: "Դետեյլինգ",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=500",
  },
  {
    name: "Անվադողեր",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500",
  },
];

const businesses = [
  {
    name: "Express Parts",
    logo: "https://placehold.co/300x300/ffffff/111111?text=EXPRESS+PARTS",
  },
  {
    name: "Bass Car",
    logo: "https://placehold.co/300x300/171717/ffffff?text=Bass+Car",
  },
  {
    name: "BMW HOUSE",
    logo: "https://placehold.co/300x300/111827/ffffff?text=BMW+HOUSE",
  },
  {
    name: "ASIA IMPORT",
    logo: "https://placehold.co/300x300/171717/ffffff?text=ASIA+IMPORT",
  },
  {
    name: "Mr. Wheels",
    logo: "https://placehold.co/300x300/111111/ffffff?text=MR.+WHEELS",
  },
  {
    name: "Arega Auto Parts",
    logo: "https://placehold.co/300x300/222222/ffffff?text=AREGA",
  },
  {
    name: "VHGROUP",
    logo: "https://placehold.co/300x300/071b55/ffffff?text=VH+GROUP",
  },
];

const otherCars = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700",
    price: "$19,700",
    name: "Ford Mustang կուպե, 2.3 լ, 2021 թ.",
    details: "2021 թ., 56,000 կմ, Բենզին, EcoBoost",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db8?w=700",
    price: "$12,500",
    name: "Ford Transit Connect, 2017 թ.",
    details: "2017 թ., Բենզին",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=700",
    price: "$17,000",
    name: "Mercedes-Benz E-Class, 3.5 լ, 2013 թ.",
    details: "2013 թ., 185,000 կմ, Բենզին",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700",
    price: "4,900,000 ֏",
    name: "Ford F-150 պիկապ, 3.3 լ, 2018 թ.",
    details: "2018 թ., 202,000 կմ, Բենզին",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=700",
    price: "$51,000",
    name: "Maserati Grecale, 2.0 լ, 2023 թ.",
    details: "2023 թ., 17,000 կմ, Բենզին",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1618843479618-39b1f7c9f7d2?w=700",
    price: "$97,000",
    name: "Mercedes-Benz GLE Coupe AMG, 4.0 լ",
    details: "2022 թ., 64,000 կմ, Բենզին",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700",
    price: "$29,900",
    name: "Land Rover Range Rover Evoque",
    details: "2019 թ., 97,000 կմ, Բենզին",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700",
    price: "$62,000",
    name: "BMW 8 Series կաբրիոլետ",
    details: "2022 թ., 65,000 կմ, Բենզին",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=700",
    price: "$11,000",
    name: "Ավտոմեքենա ZIL (ЗИЛ)",
    details: "1988 թ., Գործարանային",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700",
    price: "$29,000",
    name: "BMW X6, 4.4 լ, լիաքարշ, 2016 թ.",
    details: "2016 թ., 122,000 կմ, Բենզին",
  },
];

export default function ListAmClone() {
  const [favorites, setFavorites] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [search, setSearch] = useState("");

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden">

      {/* HEADER */}

      <header className="bg-[#141414] text-white px-4 sm:px-8 py-3 text-sm">
        <div className="max-w-[1470px] mx-auto flex justify-between items-center gap-4">
          <div className="flex gap-5 items-center">
            <button className="bg-[#383838] px-4 py-2 rounded-full">
              Ստեղծել Ձեր խանութը
            </button>
            <span className="hidden sm:block">Նույնականացում</span>
            <span className="hidden md:block">List Առաքում</span>
            <span className="hidden md:block">List Գովազդ</span>
          </div>

          <div className="flex gap-5 items-center">
            <span className="hidden sm:block">Տեղեկանք</span>
            <span className="hidden md:block">Հետադարձ կապ</span>
            🇦🇲
          </div>
        </div>
      </header>

      {/* NAVIGATION */}

      <nav className="px-4 sm:px-8">
        <div className="max-w-[1470px] mx-auto h-24 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-500 rounded-full w-12 h-12 flex items-center justify-center text-white text-3xl">
              ✿
            </div>
            <span className="text-4xl font-black">list</span>
          </div>

          <div className="flex gap-3 items-center">
            <button className="border border-blue-500 text-blue-500 px-5 py-3 rounded-full">
              Մուտք
            </button>

            <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-full">
              Տեղադրել հայտարարություն
            </button>
          </div>
        </div>
      </nav>

      {/* SEARCH */}

      <div className="px-4 sm:px-8">
        <div className="max-w-[1470px] mx-auto flex gap-3 h-16">
          <button className="bg-blue-50 text-blue-600 px-5 rounded-xl font-semibold">
            ☰ Բաժիններ
          </button>

          <div className="flex-1 relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Որոնում"
              className="w-full h-full bg-gray-100 rounded-xl pl-5 pr-12 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              <Icon.Search />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-[1470px] mx-auto px-4 sm:px-8">

        {/* CATEGORIES */}

        <section className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            ["Մարդատար մեքենաներ", "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=500"],
            ["Նոր մեքենաներ", "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=500"],
            ["Հիբրիդ և էլեկտրական", "https://images.unsplash.com/photo-1563720223185-11003d516935?w=500"],
            ["Պահեստամասեր", "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=500"],
            ["Բեռնատարներ", "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=500"],
            ["Մոտոտրանսպորտ", "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500"],
          ].map(([name, image]) => (
            <div
              key={name}
              className="h-40 relative rounded-2xl overflow-hidden bg-gray-100 cursor-pointer"
            >
              <h3 className="p-4 relative z-10 font-semibold">
                {name}
              </h3>

              <img
                src={image}
                alt={name}
                className="absolute bottom-0 right-0 w-full h-28 object-contain"
              />
            </div>
          ))}
        </section>

        {/* ADVERTISEMENTS */}

        <section className="mt-8 grid grid-cols-1 lg:grid-cols-[0.8fr_1.05fr] gap-5">

          <div className="relative overflow-hidden rounded-2xl bg-[#eaf4ff] min-h-[190px] p-6">
            <p className="text-sm mb-2">
              Ցանկանո՞ւմ եք նոր մեքենա
            </p>

            <h2 className="text-2xl font-bold">
              Ավտովարկի հաշվարկով
            </h2>

            <button className="text-blue-500 mt-12 text-lg">
              Հաշվարկել վարկը →
            </button>

            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600"
              alt="Ավտոմեքենա"
              className="absolute right-0 bottom-0 w-[40%] h-[85%] object-contain"
            />
          </div>

          <div className="relative overflow-hidden rounded-2xl min-h-[190px] bg-[#052b85]">
            <img
              src="https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=1200"
              alt="Ձմեռային բնապատկեր"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />

            <div className="relative z-10 p-6 sm:p-8 text-white">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Ամառը՝
                <br />
                քաղաքից դուրս
              </h2>

              <button className="mt-6 bg-white text-blue-700 rounded-full px-5 py-2 font-semibold">
                Ամրագրի՛ր առցանց →
              </button>
            </div>
          </div>

        </section>

        {/* SERVICES */}

        <section className="mt-14">
          <h2 className="text-2xl font-bold mb-5">
            Ծառայություններ
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {services.map((service) => (
              <div key={service.name} className="group cursor-pointer">
                <div className="h-[125px] bg-[#f4f4f4] rounded-2xl overflow-hidden flex items-center justify-center">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition duration-300"
                  />
                </div>

                <p className="text-center mt-2 text-sm sm:text-base">
                  {service.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTED CARS */}

        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-7">
            Ընտրված
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cars.map((car) => (
              <div key={car.id} className="group cursor-pointer min-w-0">
                <div className="relative h-[280px] sm:h-[320px] rounded-2xl overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <button
                    onClick={() => toggleFavorite(car.id)}
                    className={`absolute top-3 right-3 ${
                      favorites.includes(car.id)
                        ? "text-red-500"
                        : "text-white"
                    } drop-shadow-lg`}
                  >
                    <Icon.Heart filled={favorites.includes(car.id)} />
                  </button>

                  {car.badge && (
                    <span className="absolute bottom-2 left-2 bg-pink-500 text-white px-3 py-2 rounded-xl text-sm">
                      {car.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-2xl mt-4">
                  {car.price}
                </h3>

                <p className="text-lg mt-2 group-hover:text-blue-500">
                  {car.name}
                </p>

                <p className="text-gray-500 mt-2 leading-6">
                  {car.details}, {car.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CAR FILTER AND BRANDS */}

        <section className="mt-16 mb-12 bg-white rounded-[22px] shadow-[0_5px_25px_rgba(0,0,0,0.09)] p-5 sm:p-8">

          <h2 className="text-2xl font-bold mb-6">
            Գնեք Ձեր հաջորդ ավտոմեքենան
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 border border-gray-200 rounded-2xl p-2">

            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="p-4 border-b sm:border-b-0 sm:border-r outline-none bg-white"
            >
              <option value="">Մակնիշ</option>
              {brands.map(([name]) => (
                <option key={name}>{name}</option>
              ))}
            </select>

            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="p-4 border-b sm:border-b-0 sm:border-r outline-none bg-white"
            >
              <option value="">Մոդել</option>
              <option>Camry</option>
              <option>Corolla</option>
              <option>X5</option>
              <option>X6</option>
              <option>Model 3</option>
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="p-4 border-b sm:border-b-0 sm:border-r outline-none bg-white"
            >
              <option value="">Տարեթիվ</option>
              {Array.from({ length: 27 }, (_, i) => 2026 - i).map((year) => (
                <option key={year}>{year}</option>
              ))}
            </select>

            <select
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
              className="p-4 border-b sm:border-b-0 sm:border-r outline-none bg-white"
            >
              <option value="">Գին</option>
              <option>$5,000 - $10,000</option>
              <option>$10,000 - $20,000</option>
              <option>$20,000 - $30,000</option>
              <option>$30,000 - $50,000</option>
            </select>

            <button
              onClick={() =>
                console.log({
                  selectedBrand,
                  selectedModel,
                  selectedYear,
                  selectedPrice,
                })
              }
              className="bg-[#e9f3ff] text-blue-600 font-semibold rounded-xl p-4 hover:bg-blue-100"
            >
              Ցուցադրել 72,000+
            </button>
          </div>

          <p className="text-gray-600 mt-10 mb-4">
            Ընտրեք հայտնի մակնիշներից
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {brands.map(([name, logo]) => (
              <button
                key={name}
                onClick={() => setSelectedBrand(name)}
                className={`rounded-2xl h-[120px] flex flex-col items-center justify-center gap-3 transition ${
                  selectedBrand === name
                    ? "bg-blue-50 ring-2 ring-blue-500"
                    : "bg-gray-50 hover:bg-blue-50"
                }`}
              >
                <img
                  src={logo}
                  alt={name}
                  className="w-14 h-14 object-contain"
                />

                <span className="text-sm font-medium">
                  {name}
                </span>
              </button>
            ))}
          </div>

        </section>

        {/* POPULAR SEARCHES */}

        <section className="mt-14 mb-16">
          <h2 className="text-2xl font-bold mb-5">
            Հաճախ որոնված
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              "Մինչև $10,000",
              "2015 թ. սկսած",
              "Toyota Camry",
              "Mercedes-Benz E-Class",
              "Kia Forte",
              "Niva",
              "Ford Transit",
              "BMW 3 Series",
            ].map((item) => (
              <button
                key={item}
                onClick={() => setSearch(item)}
                className="bg-gray-100 hover:bg-blue-50 px-5 py-3 rounded-xl text-gray-700 transition"
              >
                ↗ {item}
              </button>
            ))}
          </div>
        </section>

      </main>

      {/* BUSINESSES */}

      <section className="mt-14 mb-16 px-4 sm:px-8">
        <div className="max-w-[1470px] mx-auto">

          <div className="flex justify-between items-center mb-7">
            <h2 className="text-2xl font-bold">
              Բիզնեսներ
            </h2>

            <button className="text-blue-600 text-lg hover:underline">
              Տեսնել ավելին →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-5">
            {businesses.map((business) => (
              <div
                key={business.name}
                className="text-center cursor-pointer group"
              >
                <div className="w-full aspect-square max-w-[145px] mx-auto overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    src={business.logo}
                    alt={business.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>

                <p className="font-semibold mt-3 text-sm sm:text-base">
                  {business.name}
                  <span className="text-blue-500"> ✿</span>
                </p>

                <div className="text-yellow-400 text-lg mt-1 tracking-wide">
                  ★★★★★
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* OTHER ANNOUNCEMENTS - LAST SECTION */}

      <section className="mt-14 mb-20 px-4 sm:px-8">
        <div className="max-w-[1470px] mx-auto">

          <h2 className="text-2xl font-bold mb-6">
            Այլ հայտարարություններ
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">

            {otherCars.map((car) => (
              <div
                key={car.id}
                className="group cursor-pointer min-w-0"
              >

                <div className="relative h-[210px] rounded-xl overflow-hidden bg-gray-100">

                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <button
                    onClick={() => toggleFavorite(car.id + 100)}
                    className={`absolute top-3 right-3 drop-shadow-lg ${
                      favorites.includes(car.id + 100)
                        ? "text-red-500"
                        : "text-white"
                    }`}
                  >
                    <Icon.Heart
                      filled={favorites.includes(car.id + 100)}
                    />
                  </button>

                </div>

                <h3 className="font-bold text-xl mt-3">
                  {car.price}
                </h3>

                <p className="text-base mt-2 group-hover:text-blue-500 transition">
                  {car.name}
                </p>

                <p className="text-gray-500 text-sm mt-2 leading-6">
                  {car.details}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>
{/* FOOTER */}

<footer className="w-full bg-[#f5f5f5] border-t border-gray-200">
  <div className="max-w-[1280px] mx-auto min-h-[52px] px-4 flex flex-col sm:flex-row justify-between items-center gap-3 py-3">

    <p className="text-sm text-gray-900">
      © 2005-2026 List.am
    </p>

    <div className="flex flex-wrap justify-center items-center gap-5 text-sm text-gray-900">
      <a href="#" className="hover:text-blue-600 transition">
        Տեղեկանք
      </a>

      <a href="#" className="hover:text-blue-600 transition">
        Հետադարձ կապ
      </a>

      <a href="#" className="hover:text-blue-600 transition">
        Օգտագործման համաձայնագիր
      </a>
    </div>

  </div>
</footer>
    </div>
  );
}
