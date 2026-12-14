import React, { useState } from 'react';

const SUBCATEGORIES = [
    { id: 1, name: 'Հեռախոսներ և աքսեսուարներ', count: '48,210' },
    { id: 2, name: 'Համակարգիչներ', count: '19,450' },
    { id: 3, name: 'Նոութբուքեր', count: '12,830' },
    { id: 4, name: 'Հեռուստացույցներ', count: '6,120' },
    { id: 5, name: 'Աուդիո և վիդեոտեխնիկա', count: '9,340' },
    { id: 6, name: 'Խաղային կցորդներ և խաղեր', count: '5,790' },
    { id: 7, name: 'Ֆոտոխցիկներ և օբյեկտիվներ', count: '3,410' },
    { id: 8, name: 'Պլանշետներ և էլ. գրքեր', count: '4,180' },
];

const INITIAL_LISTINGS = [
    {
        id: 101,
        title: 'iPhone 15 Pro Max 256GB Natural Titanium, իդեալական վիճակ',
        price: 435000,
        currency: '֏',
        location: 'Երևան, Կենտրոն',
        date: 'Այսօր, 16:45',
        condition: 'Օգտագործված',
        category: 'Հեռախոսներ և աքսեսուարներ',
        isTop: true,
        isUrgent: false,
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500&q=80',
    },
    {
        id: 102,
        title: 'MacBook Pro 14 M3 Pro 18GB / 512GB Space Black (Նոր, փակ տուփ)',
        price: 780000,
        currency: '֏',
        location: 'Երևան, Արաբկիր',
        date: 'Այսօր, 15:20',
        condition: 'Նոր',
        category: 'Նոութբուքեր',
        isTop: true,
        isUrgent: true,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80',
    },
    {
        id: 103,
        title: 'Sony PlayStation 5 Slim 1TB + 2 օրիգինալ DualSense',
        price: 225000,
        currency: '֏',
        location: 'Երևան, Աջափնյակ',
        date: 'Այսօր, 14:10',
        condition: 'Նոր',
        category: 'Խաղային կցորդներ և խաղեր',
        isTop: true,
        isUrgent: false,
        image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=500&q=80',
    },
    {
        id: 104,
        title: 'Samsung 55" QLED 4K Smart TV (2024 մոդել, երաշխիքով)',
        price: 310000,
        currency: '֏',
        location: 'Երևան, Մալաթիա-Սեբաստիա',
        date: 'Այսօր, 12:30',
        condition: 'Նոր',
        category: 'Հեռուստացույցներ',
        isTop: true,
        isUrgent: false,
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=80',
    },
    {
        id: 105,
        title: 'Խաղային համակարգիչ RTX 4070 / i7-13700K / 32GB DDR5 / 1TB NVMe',
        price: 640000,
        currency: '֏',
        location: 'Երևան, Նոր Նորք',
        date: 'Այսօր, 11:05',
        condition: 'Նոր',
        category: 'Համակարգիչներ',
        isTop: false,
        isUrgent: true,
        image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=500&q=80',
    },
    {
        id: 106,
        title: 'AirPods Pro 2nd Generation USB-C (Օրիգինալ, ստուգվող սերիականով)',
        price: 88000,
        currency: '֏',
        location: 'Գյումրի',
        date: 'Երեկ, 21:40',
        condition: 'Նոր',
        category: 'Աուդիո և վիդեոտեխնիկա',
        isTop: false,
        isUrgent: false,
        image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=500&q=80',
    },
    {
        id: 107,
        title: 'Canon EOS R6 Mark II Body + RF 24-105mm օբյեկտիվ',
        price: 920000,
        currency: '֏',
        location: 'Երևան, Կենտրոն',
        date: 'Երեկ, 19:15',
        condition: 'Օգտագործված',
        category: 'Ֆոտոխցիկներ և օբյեկտիվներ',
        isTop: false,
        isUrgent: false,
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=80',
    },
    {
        id: 108,
        title: 'iPad Air 5 M1 64GB Wi-Fi Blue + Apple Pencil 2',
        price: 215000,
        currency: '֏',
        location: 'Վանաձոր',
        date: 'Երեկ, 17:50',
        condition: 'Օգտագործված',
        category: 'Պլանշետներ և էլ. գրքեր',
        isTop: false,
        isUrgent: false,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=80',
    },
];

export default function Elektronika() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSubcategory, setSelectedSubcategory] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('Բոլորը');
    const [conditionFilter, setConditionFilter] = useState('Բոլորը');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [onlyWithPhoto, setOnlyWithPhoto] = useState(true);
    const [sortBy, setSortBy] = useState('newest');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' կամ 'list'
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (id) => {
        setFavorites((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    // Ֆիլտրման և տեսակավորման տրամաբանություն
    const filteredListings = INITIAL_LISTINGS.filter((item) => {
        const matchesSearch = item.title
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesSub =
            !selectedSubcategory || item.category === selectedSubcategory;
        const matchesRegion =
            selectedRegion === 'Բոլորը' || item.location.includes(selectedRegion);
        const matchesCondition =
            conditionFilter === 'Բոլորը' || item.condition === conditionFilter;
        const matchesMin = !minPrice || item.price >= Number(minPrice);
        const matchesMax = !maxPrice || item.price <= Number(maxPrice);

        return (
            matchesSearch &&
            matchesSub &&
            matchesRegion &&
            matchesCondition &&
            matchesMin &&
            matchesMax
        );
    }).sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        return b.id - a.id;
    });

    const topListings = filteredListings.filter((item) => item.isTop);
    const regularListings = filteredListings;

    const formatPrice = (price) => {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    };

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedSubcategory('');
        setSelectedRegion('Բոլորը');
        setConditionFilter('Բոլորը');
        setMinPrice('');
        setMaxPrice('');
    };

    return (
        <div className="min-h-screen bg-[#f5f6f8] text-[#222222] font-sans">
            {/* Վերևի նավիգացիոն վահանակ (Header) */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
                <div className="max-w-[1240px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
                    {/* Լոգո և Բաժիններ */}
                    <div className="flex items-center gap-6">
                        <a
                            href="#top"
                            onClick={(e) => {
                                e.preventDefault();
                                resetFilters();
                            }}
                            className="flex items-center select-none"
                        >
                            <span className="text-3xl font-extrabold tracking-tight text-[#0073e6]">
                                List
                            </span>
                            <span className="text-3xl font-extrabold tracking-tight text-[#333]">
                                .am
                            </span>
                        </a>

                        <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md bg-gray-100 hover:bg-gray-200 text-sm font-medium text-gray-700 transition">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            Բաժիններ
                        </button>
                    </div>

                    {/* Որոնման դաշտ */}
                    <div className="flex-1 max-w-xl">
                        <div className="relative flex items-center">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Որոնել Էլեկտրոնիկա բաժնում..."
                                className="w-full h-10 pl-4 pr-12 rounded-full border border-gray-300 bg-[#f5f6f8] focus:bg-white focus:border-[#0073e6] focus:outline-none text-sm transition"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-10 text-gray-400 hover:text-gray-600 text-sm px-1"
                                >
                                    ✕
                                </button>
                            )}
                            <button className="absolute right-1.5 w-7 h-7 rounded-full bg-[#0073e6] text-white flex items-center justify-center hover:bg-[#005bb5] transition">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Աջակողմյան գործողություններ */}
                    <div className="flex items-center gap-3">
                        <button className="hidden sm:block text-sm text-gray-600 hover:text-[#0073e6] font-medium">
                            Իմ էջը
                        </button>
                        <button className="bg-[#0073e6] hover:bg-[#005bb5] text-white text-sm font-medium px-4 py-2 rounded-full transition shadow-sm whitespace-nowrap">
                            Տեղադրել հայտարարություն
                        </button>
                    </div>
                </div>
            </header>

            {/* Հիմնական կոնտեյներ */}
            <main className="max-w-[1240px] mx-auto px-4 py-5">
                {/* Breadcrumbs (Նավիգացիոն շղթա) */}
                <nav className="text-xs text-gray-500 flex items-center gap-1.5 mb-2">
                    <span className="hover:text-[#0073e6] cursor-pointer">Գլխավոր</span>
                    <span>›</span>
                    <span
                        onClick={() => setSelectedSubcategory('')}
                        className={`cursor-pointer ${selectedSubcategory ? 'hover:text-[#0073e6]' : 'text-gray-800 font-medium'
                            }`}
                    >
                        Էլեկտրոնիկա
                    </span>
                    {selectedSubcategory && (
                        <>
                            <span>›</span>
                            <span className="text-gray-800 font-medium">{selectedSubcategory}</span>
                        </>
                    )}
                </nav>

                {/* Վերնագիր */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h1 className="text-2xl font-bold text-gray-900">
                        {selectedSubcategory || 'Էլեկտրոնիկա'}
                    </h1>
                    <span className="text-sm text-gray-500">
                        Գտնվել է {filteredListings.length} հայտարարություն
                    </span>
                </div>

                {/* Ենթաբաժինների բլոկ */}
                <div className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-xs mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                        {SUBCATEGORIES.map((sub) => {
                            const isSelected = selectedSubcategory === sub.name;
                            return (
                                <button
                                    key={sub.id}
                                    onClick={() =>
                                        setSelectedSubcategory(isSelected ? '' : sub.name)
                                    }
                                    className={`flex items-center justify-between text-left px-3 py-2 rounded-lg text-sm transition ${isSelected
                                            ? 'bg-[#e6f2ff] text-[#0073e6] font-semibold'
                                            : 'hover:bg-gray-100 text-gray-700'
                                        }`}
                                >
                                    <span className="truncate pr-2">{sub.name}</span>
                                    <span className="text-xs text-gray-400 shrink-0">{sub.count}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 2 սյունակով հիմնական հատված՝ Ֆիլտրեր + Հայտարարություններ */}
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Ձախ սյունակ՝ Ֆիլտրեր */}
                    <aside className="w-full lg:w-[270px] shrink-0">
                        <div className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-xs space-y-5">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                                <h2 className="font-semibold text-sm text-gray-800">Ֆիլտրեր</h2>
                                <button
                                    onClick={resetFilters}
                                    className="text-xs text-[#0073e6] hover:underline"
                                >
                                    Մաքրել
                                </button>
                            </div>

                            {/* Տարածաշրջան */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                                    Տարածաշրջան
                                </label>
                                <select
                                    value={selectedRegion}
                                    onChange={(e) => setSelectedRegion(e.target.value)}
                                    className="w-full h-9 px-2.5 text-sm border border-gray-300 rounded-lg bg-white focus:border-[#0073e6] focus:outline-none"
                                >
                                    <option value="Բոլորը">Բոլոր տարածաշրջանները</option>
                                    <option value="Երևան">Երևան</option>
                                    <option value="Կենտրոն">Երևան — Կենտրոն</option>
                                    <option value="Արաբկիր">Երևան — Արաբկիր</option>
                                    <option value="Աջափնյակ">Երևան — Աջափնյակ</option>
                                    <option value="Գյումրի">Գյումրի</option>
                                    <option value="Վանաձոր">Վանաձոր</option>
                                </select>
                            </div>

                            {/* Գին */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                                    Գին (AMD ֏)
                                </label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="Սկսած"
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                        className="w-1/2 h-9 px-2.5 text-sm border border-gray-300 rounded-lg focus:border-[#0073e6] focus:outline-none"
                                    />
                                    <span className="text-gray-400">-</span>
                                    <input
                                        type="number"
                                        placeholder="Մինչև"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                        className="w-1/2 h-9 px-2.5 text-sm border border-gray-300 rounded-lg focus:border-[#0073e6] focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* Վիճակ */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                                    Վիճակ
                                </label>
                                <div className="space-y-1.5 text-sm">
                                    {['Բոլորը', 'Նոր', 'Օգտագործված'].map((cond) => (
                                        <label key={cond} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="condition"
                                                checked={conditionFilter === cond}
                                                onChange={() => setConditionFilter(cond)}
                                                className="accent-[#0073e6]"
                                            />
                                            <span className="text-gray-700">{cond}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Լրացուցիչ նշումներ */}
                            <div className="pt-2 border-t border-gray-100 space-y-2 text-sm">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={onlyWithPhoto}
                                        onChange={(e) => setOnlyWithPhoto(e.target.checked)}
                                        className="rounded accent-[#0073e6]"
                                    />
                                    <span className="text-gray-700">Միայն նկարով</span>
                                </label>
                            </div>
                        </div>
                    </aside>

                    {/* Աջ սյունակ՝ Հայտարարությունների ցանկ */}
                    <section className="flex-1 min-w-0">
                        {/* Թոփ հայտարարություններ */}
                        {topListings.length > 0 && (
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <h2 className="text-base font-bold text-gray-800 flex items-center gap-1.5">
                                        <span className="inline-block w-2 h-2 rounded-full bg-amber-400"></span>
                                        Թոփ հայտարարություններ
                                    </h2>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {topListings.map((item) => (
                                        <ListingCard
                                            key={`top-${item.id}`}
                                            item={item}
                                            isFavorite={favorites.includes(item.id)}
                                            onToggleFavorite={toggleFavorite}
                                            formatPrice={formatPrice}
                                            viewMode="grid"
                                            highlightTop
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Տեսակավորման և տեսքի կառավարման վահանակ */}
                        <div className="bg-white rounded-xl px-4 py-2.5 border border-gray-200/80 mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-sm">
                                <span className="text-gray-500">Դասավորել՝</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="font-medium text-gray-800 bg-transparent focus:outline-none cursor-pointer"
                                >
                                    <option value="newest">Նորերը սկզբում</option>
                                    <option value="price_asc">Էժանից թանկ</option>
                                    <option value="price_desc">Թանկից էժան</option>
                                </select>
                            </div>

                            {/* Ցուցադրման ռեժիմ (Grid / List) */}
                            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    title="Ցանցային տեսք"
                                    className={`p-1.5 rounded-md transition ${viewMode === 'grid'
                                            ? 'bg-white text-[#0073e6] shadow-xs'
                                            : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    title="Ցուցակային տեսք"
                                    className={`p-1.5 rounded-md transition ${viewMode === 'list'
                                            ? 'bg-white text-[#0073e6] shadow-xs'
                                            : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Բոլոր հայտարարությունները */}
                        <h2 className="text-base font-bold text-gray-800 mb-3">
                            Բոլոր հայտարարությունները
                        </h2>

                        {regularListings.length === 0 ? (
                            <div className="bg-white rounded-xl p-10 text-center border border-gray-200">
                                <p className="text-gray-500 mb-3">
                                    Ձեր ընտրած պարամետրերով հայտարարություններ չեն գտնվել։
                                </p>
                                <button
                                    onClick={resetFilters}
                                    className="px-4 py-2 bg-[#0073e6] text-white text-sm rounded-lg hover:bg-[#005bb5]"
                                >
                                    Վերականգնել ֆիլտրերը
                                </button>
                            </div>
                        ) : (
                            <div
                                className={
                                    viewMode === 'grid'
                                        ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5'
                                        : 'flex flex-col gap-3'
                                }
                            >
                                {regularListings.map((item) => (
                                    <ListingCard
                                        key={item.id}
                                        item={item}
                                        isFavorite={favorites.includes(item.id)}
                                        onToggleFavorite={toggleFavorite}
                                        formatPrice={formatPrice}
                                        viewMode={viewMode}
                                    />
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </main>

            {/* Ստորին հատված (Footer) */}
            <footer className="bg-white border-t border-gray-200 mt-12 py-6 text-xs text-gray-500">
                <div className="max-w-[1240px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>© 2005–2026 List.am — Անվճար հայտարարությունների կայք</div>
                    <div className="flex items-center gap-5">
                        <span className="hover:text-gray-800 cursor-pointer">Օգնություն</span>
                        <span className="hover:text-gray-800 cursor-pointer">Կանոններ</span>
                        <span className="hover:text-gray-800 cursor-pointer">Կապ մեզ հետ</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

/* Առանձին հայտարարության քարտի կոմպոնենտ */
function ListingCard({
    item,
    isFavorite,
    onToggleFavorite,
    formatPrice,
    viewMode,
    highlightTop = false,
}) {
    if (viewMode === 'list') {
        return (
            <div className="bg-white rounded-xl border border-gray-200/80 hover:shadow-md transition p-3 flex gap-4 relative group">
                <div className="w-44 h-32 rounded-lg overflow-hidden bg-gray-100 shrink-0 relative">
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    {item.isUrgent && (
                        <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            ՇՏԱՊ
                        </span>
                    )}
                </div>

                <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                        <div className="flex items-start justify-between gap-2">
                            <h3 className="text-base font-semibold text-gray-800 group-hover:text-[#0073e6] transition line-clamp-2 cursor-pointer">
                                {item.title}
                            </h3>
                            <button
                                onClick={() => onToggleFavorite(item.id)}
                                className="text-gray-400 hover:text-red-500 transition p-1"
                                title="Ավելացնել նախընտրածներում"
                            >
                                {isFavorite ? '❤️' : '🤍'}
                            </button>
                        </div>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                            {formatPrice(item.price)} {item.currency}
                        </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                        <span>
                            {item.location} • <span className="text-gray-700">{item.condition}</span>
                        </span>
                        <span>{item.date}</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`bg-white rounded-xl border overflow-hidden hover:shadow-md transition flex flex-col justify-between group ${highlightTop ? 'border-amber-200 bg-amber-50/10' : 'border-gray-200/80'
                }`}
        >
            <div>
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden relative">
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    {item.isUrgent && (
                        <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            ՇՏԱՊ
                        </span>
                    )}
                    <button
                        onClick={() => onToggleFavorite(item.id)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/85 backdrop-blur-xs flex items-center justify-center text-sm shadow-xs hover:scale-110 transition"
                    >
                        {isFavorite ? '❤️' : '🤍'}
                    </button>
                </div>

                <div className="p-3">
                    <div className="text-base font-bold text-gray-900 mb-1">
                        {formatPrice(item.price)} {item.currency}
                    </div>
                    <h3 className="text-xs sm:text-sm text-gray-700 group-hover:text-[#0073e6] transition line-clamp-2 leading-snug cursor-pointer">
                        {item.title}
                    </h3>
                </div>
            </div>

            <div className="px-3 pb-2.5 pt-1 text-[11px] text-gray-400 flex items-center justify-between">
                <span className="truncate">{item.location}</span>
                <span className="shrink-0 ml-1">{item.date.split(',')[0]}</span>
            </div>
        </div>
    );
}