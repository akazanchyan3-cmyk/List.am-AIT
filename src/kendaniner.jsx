export default function Kendaniner() { return (<div style={{ border: '1px solid #ccc', padding: '14px', margin: '10px 0', borderRadius: '8px' }}><h2>Կենդանիներ</h2><p>Պատասխանատու՝ <b>Gor</b></p></div>); }
import React, { useState, useMemo } from 'react';
import {
  Search,
  Camera,
  LayoutGrid,
  List as ListIcon,
  Heart,
  ChevronDown,
  ChevronRight,
  SlidersHorizontal,
  Play,
  Info,
  X,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Check,
  Sparkles,
  Globe,
  Menu
} from 'lucide-react';

// --- LIST.AM LOGO COMPONENT ---
const ListAmLogo = () => (
  <a href="#top" className="flex items-center gap-2 select-none group">
    <div className="w-8 h-8 rounded-full bg-[#0077FF] flex items-center justify-center shadow-sm group-hover:bg-[#0066DB] transition-colors">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M6.5 8.5L13 5.5L11.5 11.5L17.5 15.5L11 18.5L12.5 12.5L6.5 8.5Z"
          fill="white"
          stroke="white"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="9.5" r="2.2" fill="#0077FF" />
        <circle cx="14.5" cy="14.5" r="2.2" fill="#0077FF" />
      </svg>
    </div>
    <span className="text-[26px] font-extrabold tracking-tight text-[#111827] leading-none font-sans">
      list
    </span>
  </a>
);

// --- SUBCATEGORIES DATA ---
const SUBCATEGORIES = [
  {
    id: 'pets',
    title: 'Տնային կենդանիներ',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'livestock',
    title: 'Գյուղատնտեսական կենդանիներ',
    image: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'supplies',
    title: 'Ապրանքներ կենդանիների համար',
    image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'food',
    title: 'Կերակրամիջոց',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=300&q=80',
  },
];

// --- TOP LISTINGS DATA ---
const TOP_LISTINGS = [
  {
    id: 't1',
    priceAmd: 70000,
    title: 'Բելգիական մալինուա (մաքրացեղ)',
    meta: 'Արաբկիր, Երևան · 3 օր առաջ',
    category: 'Տնային կենդանիներ',
    sub: 'pets',
    location: 'Երևան',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b1e95?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't2',
    priceAmd: 500000,
    title: 'Շան բույն՝ մեծ չափսերի շան համար',
    meta: 'Արաբկիր, Երևան · 1 օր առաջ',
    category: 'Ապրանքներ կենդանիների համար',
    sub: 'supplies',
    location: 'Երևան',
    hasDelivery: true,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't3',
    priceAmd: 5500,
    title: 'Ջունգարիկ համստեր իր համար նախատեսված ամեն ինչով...',
    meta: 'Կենտրոն, Երևան · Այսօր',
    category: 'Տնային կենդանիներ',
    sub: 'pets',
    location: 'Երևան',
    hasDelivery: true,
    image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't4',
    priceAmd: 8000,
    title: 'Աքաղաղ, մաքրացեղ աքլոր, սպիտակ խոշոր',
    meta: 'Արմավիր · 12 ժամ առաջ',
    category: 'Գյուղատնտեսական կենդանիներ',
    sub: 'livestock',
    location: 'Արմավիր',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't5',
    priceAmd: 80000,
    title: 'Շան բույն՝ ամուր տախտակներից, մեծ և փոքր',
    meta: 'Արաբկիր, Երևան · 2 օր առաջ',
    category: 'Ապրանքներ կենդանիների համար',
    sub: 'supplies',
    location: 'Երևան',
    hasDelivery: true,
    image: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't6',
    priceAmd: 550000,
    title: 'Պոմերանյան շպից Померанский шпиц',
    meta: 'Արաբկիր, Երևան · 3 ժամ առաջ',
    category: 'Տնային կենդանիներ',
    sub: 'pets',
    location: 'Երևան',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't7',
    priceAmd: 550000,
    title: 'Պոմերանյան շպից Pomeranski shpic Померанский шпиц',
    meta: 'Կենտրոն, Երևան · 5 ժամ առաջ',
    category: 'Տնային կենդանիներ',
    sub: 'pets',
    location: 'Երևան',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1615266895738-11f1371cd7e5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't8',
    priceAmd: null,
    customPriceLabel: 'Նվիրում եմ անվճար',
    title: 'Նվիրում եմ նորմալիկ/լավ կատու',
    meta: 'Կենտրոն, Երևան · 6 ժամ առաջ',
    category: 'Տնային կենդանիներ',
    sub: 'pets',
    location: 'Երևան',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't9',
    priceAmd: 25000,
    title: 'Պիտբուլի և Բուլլտերիերի խառնուրդ 11 շնիկներ',
    meta: 'Ավան, Երևան · 1 օր առաջ',
    category: 'Տնային կենդանիներ',
    sub: 'pets',
    location: 'Երևան',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&w=600&q=80',
  },
];

// --- REGULAR LISTINGS DATA ---
const REGULAR_LISTINGS = [
  {
    id: 'r1',
    priceAmd: 60000,
    title: 'Վաճառվում են մեղվաընտանիքներ',
    meta: 'Կոտայք · 18 րոպե առաջ',
    category: 'Գյուղատնտեսական կենդանիներ',
    sub: 'livestock',
    location: 'Կոտայք',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'r2',
    priceAmd: 50000,
    title: 'Խոզաբուծություն մաքրացեղ',
    meta: 'Արարատ · 25 րոպե առաջ',
    category: 'Գյուղատնտեսական կենդանիներ',
    sub: 'livestock',
    location: 'Արարատ',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'r3',
    priceAmd: 3800,
    title: 'Հնդկահավ Գերմանիա Հնդկահավ РАДОС, ИНДЮК',
    meta: 'Արմավիր · 41 րոպե առաջ',
    category: 'Գյուղատնտեսական կենդանիներ',
    sub: 'livestock',
    location: 'Արմավիր',
    hasDelivery: false,
    image: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'r4',
    priceAmd: 1800,
    title: 'Ոչխար էգ պտղաբեր',
    meta: 'Շիրակ · 1 ժամ առաջ',
    category: 'Գյուղատնտեսական կենդանիներ',
    sub: 'livestock',
    location: 'Շիրակ',
    hasDelivery: false,
    hasVideo: true,
    image: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'r5',
    priceAmd: 250000,
    title: 'Ձկներ ակվարիումով',
    meta: 'Նոր Նորք, Երևան · 1 ժամ առաջ',
    category: 'Տնային կենդանիներ',
    sub: 'pets',
    location: 'Երևան',
    hasDelivery: true,
    image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'r6',
    priceAmd: 15000,
    title: 'Թութակների վանդակներ է վաճառվում',
    meta: 'Մալաթիա-Սեբաստիա, Երևան · 2 ժամ առաջ',
    category: 'Ապրանքներ կենդանիների համար',
    sub: 'supplies',
    location: 'Երևան',
    hasDelivery: true,
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
  },
];

const LOCATIONS = ['Բոլորը', 'Երևան', 'Կոտայք', 'Արմավիր', 'Արարատ', 'Շիրակ'];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('Բոլորը');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currency, setCurrency] = useState('AMD'); // 'AMD' or 'USD'
  const [onlyDelivery, setOnlyDelivery] = useState(false);
  const [sortOrder, setSortOrder] = useState('default');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [favorites, setFavorites] = useState({});
  const [activeListing, setActiveListing] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      showToast(next[id] ? 'Ավելացվեց ընտրյալների ցանկում' : 'Հեռացվեց ընտրյալներից');
      return next;
    });
  };

  const formatPrice = (item) => {
    if (item.customPriceLabel) return item.customPriceLabel;
    if (!item.priceAmd) return 'Պայմանագրային';
    if (currency === 'USD') {
      const usd = Math.max(1, Math.round(item.priceAmd / 390));
      return `$${usd.toLocaleString()}`;
    }
    return `${item.priceAmd.toLocaleString()} ֏`;
  };

  const filterAndSort = (list) => {
    let result = list.filter((item) => {
      if (selectedSubcategory !== 'all' && item.sub !== selectedSubcategory) return false;
      if (selectedLocation !== 'Բոլորը' && item.location !== selectedLocation) return false;
      if (onlyDelivery && !item.hasDelivery) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        if (!item.title.toLowerCase().includes(q) && !item.meta.toLowerCase().includes(q)) {
          return false;
        }
      }
      const rate = currency === 'USD' ? 390 : 1;
      if (minPrice !== '' && item.priceAmd !== null) {
        if (item.priceAmd < Number(minPrice) * rate) return false;
      }
      if (maxPrice !== '' && item.priceAmd !== null) {
        if (item.priceAmd > Number(maxPrice) * rate) return false;
      }
      return true;
    });

    if (sortOrder === 'price_asc') {
      result = [...result].sort((a, b) => (a.priceAmd || 0) - (b.priceAmd || 0));
    } else if (sortOrder === 'price_desc') {
      result = [...result].sort((a, b) => (b.priceAmd || 0) - (a.priceAmd || 0));
    }
    return result;
  };

  const filteredTop = useMemo(
    () => filterAndSort(TOP_LISTINGS),
    [selectedSubcategory, selectedLocation, onlyDelivery, searchQuery, minPrice, maxPrice, currency, sortOrder]
  );

  const filteredRegular = useMemo(
    () => filterAndSort(REGULAR_LISTINGS),
    [selectedSubcategory, selectedLocation, onlyDelivery, searchQuery, minPrice, maxPrice, currency, sortOrder]
  );

  const ListingCard = ({ item, isTop }) => {
    const isFav = !!favorites[item.id];
    const isFree = Boolean(item.customPriceLabel);

    if (viewMode === 'list') {
      return (
        <div
          onClick={() => setActiveListing(item)}
          className={`group flex gap-3.5 p-2.5 rounded-xl border transition-all cursor-pointer ${
            isTop
              ? 'bg-[#FFFDF5] border-[#F6E9C3] hover:shadow-md'
              : 'bg-white border-gray-200 hover:shadow-md'
          }`}
        >
          <div className="relative w-44 h-32 shrink-0 rounded-lg overflow-hidden bg-gray-100">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {item.hasVideo && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
              </div>
            )}
            <button
              onClick={(e) => toggleFavorite(e, item.id)}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-90"
            >
              <Heart
                className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : 'text-gray-500'}`}
              />
            </button>
          </div>
          <div className="flex flex-col justify-between py-0.5 flex-1">
            <div>
              <div className={`font-bold ${isFree ? 'text-[13px] text-[#0077FF]' : 'text-[16px] text-gray-900'}`}>
                {formatPrice(item)}
              </div>
              <h3 className="text-[14px] text-gray-800 font-normal mt-1 line-clamp-2 group-hover:text-[#0077FF] transition-colors">
                {item.title}
              </h3>
            </div>
            <div className="text-[11px] text-gray-400">{item.meta}</div>
          </div>
        </div>
      );
    }

    return (
      <div
        onClick={() => setActiveListing(item)}
        className={`group flex flex-col rounded-xl overflow-hidden border transition-all cursor-pointer ${
          isTop
            ? 'bg-[#FFFDF4] border-[#F6E9C3] hover:shadow-[0_4px_14px_rgba(0,0,0,0.08)]'
            : 'bg-white border-transparent hover:border-gray-200 hover:shadow-[0_4px_14px_rgba(0,0,0,0.06)]'
        }`}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 rounded-t-xl">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />

          {/* Video Play Overlay if applicable */}
          {item.hasVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/15">
              <div className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-[1px] flex items-center justify-center shadow-md">
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              </div>
            </div>
          )}

          {/* Heart Favorite Icon */}
          <button
            onClick={(e) => toggleFavorite(e, item.id)}
            aria-label="Ավելացնել ընտրյալներին"
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-90"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFav ? 'fill-[#FF3B30] text-[#FF3B30]' : 'text-gray-400 hover:text-gray-600'
              }`}
            />
          </button>
        </div>

        {/* Text Details */}
        <div className="p-2.5 flex flex-col flex-1 justify-between">
          <div>
            <div
              className={`font-bold leading-tight ${
                isFree ? 'text-[12px] text-[#0077FF]' : 'text-[15px] text-[#111827]'
              }`}
            >
              {formatPrice(item)}
            </div>
            <h3 className="text-[12.5px] leading-[1.35] text-[#222222] mt-1 line-clamp-2 group-hover:text-[#0077FF] transition-colors">
              {item.title}
            </h3>
          </div>
          <div className="text-[10.5px] text-[#8E95A2] mt-2 leading-tight">
            {item.meta}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#111827] font-sans antialiased">
      {/* --- VERY TOP DARK UTILITY BAR --- */}
      <div className="bg-[#1C212B] text-gray-300 text-[11px]">
        <div className="max-w-[1140px] mx-auto px-4 h-7 flex items-center justify-between">
          <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap">
            <a href="#rules" className="hover:text-white transition-colors">Անվտանգության կանոններ</a>
            <a href="#help" className="hover:text-white transition-colors">Օգնության կենտրոն</a>
            <a href="#business" className="hover:text-white transition-colors">Բիզնես էջեր</a>
            <a href="#delivery" className="hover:text-white transition-colors flex items-center gap-1">
              <span>List Առաքում</span>
              <span className="bg-[#E11D48] text-white text-[9px] font-bold px-1 rounded">NEW</span>
            </a>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <button className="hover:text-white flex items-center gap-1">
              <Globe className="w-3 h-3" />
              <span>Հայերեն</span>
            </button>
            <span className="text-gray-600">|</span>
            <span>Հայաստան</span>
          </div>
        </div>
      </div>

      {/* --- MAIN STICKY HEADER --- */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200/90">
        <div className="max-w-[1140px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          {/* Left: Logo + Categories button + Search Bar */}
          <div className="flex items-center gap-3 flex-1">
            <ListAmLogo />

            <button
              onClick={() => setSelectedSubcategory('all')}
              className="hidden md:flex items-center gap-2 bg-[#EBF3FE] hover:bg-[#DCEAFE] text-[#0077FF] font-medium text-[13px] px-3.5 py-2 rounded-lg transition-colors shrink-0"
            >
              <Menu className="w-4 h-4" />
              <span>Բաժիններ</span>
            </button>

            {/* Search Input */}
            <div className="relative flex-1 max-w-[540px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Որոնում"
                className="w-full h-9 pl-9 pr-10 bg-[#F3F4F6] hover:bg-[#ECEEF1] focus:bg-white border border-transparent focus:border-[#0077FF] rounded-lg text-[13px] text-gray-800 placeholder-gray-400 outline-none transition-all"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : null}
              <button
                title="Որոնել լուսանկարով"
                onClick={() => showToast('Լուսանկարով որոնման գործիք')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#0077FF] hover:text-[#005FCC]"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Login + Post Ad CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => showToast('Մուտք գործելու պատուհան')}
              className="text-[13px] font-medium text-gray-700 hover:text-[#0077FF] px-3 py-1.5 rounded-lg border border-gray-200 hover:border-[#0077FF]/40 transition-colors"
            >
              Մուտք
            </button>
            <button
              onClick={() => showToast('Նոր հայտարարության տեղադրում')}
              className="bg-[#0077FF] hover:bg-[#0066DB] text-white text-[13px] font-medium px-4 py-2 rounded-lg shadow-sm transition-colors"
            >
              Տեղադրել հայտարարություն
            </button>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <main className="max-w-[1140px] mx-auto px-4 pt-3 pb-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[11px] text-gray-400 mb-1.5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setSelectedSubcategory('all');
            }}
            className="hover:text-[#0077FF] transition-colors"
          >
            Գլխավոր
          </a>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-500">Կենդանիներ</span>
        </nav>

        {/* Page Title */}
        <h1 className="text-[22px] font-bold text-[#111827] tracking-tight mb-4">
          Կենդանիներ
        </h1>

        {/* Subcategory Visual Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-[700px] mb-6">
          {SUBCATEGORIES.map((sub) => {
            const active = selectedSubcategory === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => setSelectedSubcategory(active ? 'all' : sub.id)}
                className={`group flex flex-col items-center text-center transition-all ${
                  active ? 'scale-[1.01]' : ''
                }`}
              >
                <div
                  className={`w-full h-[86px] rounded-xl overflow-hidden flex items-center justify-center p-2 transition-all ${
                    active
                      ? 'bg-[#EBF3FE] ring-2 ring-[#0077FF]'
                      : 'bg-[#F4F5F7] group-hover:bg-[#ECEEF2]'
                  }`}
                >
                  <img
                    src={sub.image}
                    alt={sub.title}
                    className="h-full w-auto object-contain rounded-lg mix-blend-multiply group-hover:scale-105 transition-transform"
                  />
                </div>
                <span
                  className={`text-[11.5px] font-medium mt-1.5 leading-tight px-1 ${
                    active ? 'text-[#0077FF] font-semibold' : 'text-gray-700 group-hover:text-[#0077FF]'
                  }`}
                >
                  {sub.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* --- TWO-COLUMN LAYOUT: SIDEBAR + LISTINGS --- */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* LEFT FILTER SIDEBAR */}
          <aside className="w-full lg:w-[235px] shrink-0 space-y-5 text-[12.5px]">
            {/* Category Tree */}
            <div>
              <button
                onClick={() => setSelectedSubcategory('all')}
                className={`font-bold text-left block w-full mb-2 ${
                  selectedSubcategory === 'all' ? 'text-[#111827]' : 'text-gray-700 hover:text-[#0077FF]'
                }`}
              >
                Կենդանիներ
              </button>
              <ul className="space-y-1.5 pl-2.5 border-l border-gray-200">
                {SUBCATEGORIES.map((sub) => (
                  <li key={sub.id}>
                    <button
                      onClick={() =>
                        setSelectedSubcategory(selectedSubcategory === sub.id ? 'all' : sub.id)
                      }
                      className={`text-left leading-snug transition-colors ${
                        selectedSubcategory === sub.id
                          ? 'text-[#0077FF] font-semibold'
                          : 'text-gray-600 hover:text-[#0077FF]'
                      }`}
                    >
                      {sub.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location Dropdown */}
            <div>
              <label className="block font-bold text-[#111827] mb-1.5">
                Տարածաշրջան
              </label>
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full appearance-none bg-[#F4F5F7] hover:bg-[#ECEEF1] border border-transparent focus:border-[#0077FF] focus:bg-white rounded-lg px-3 py-2 pr-8 text-[12.5px] text-gray-700 outline-none cursor-pointer transition-colors"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Price Filter + Currency Selector */}
            <div>
              <label className="block font-bold text-[#111827] mb-1.5">Գին</label>
              <div className="grid grid-cols-2 gap-2 mb-2.5">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Սկսած"
                  className="w-full bg-[#F4F5F7] focus:bg-white border border-transparent focus:border-[#0077FF] rounded-lg px-2.5 py-1.5 text-[12px] text-gray-800 placeholder-gray-400 outline-none"
                />
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Մինչև"
                  className="w-full bg-[#F4F5F7] focus:bg-white border border-transparent focus:border-[#0077FF] rounded-lg px-2.5 py-1.5 text-[12px] text-gray-800 placeholder-gray-400 outline-none"
                />
              </div>

              {/* Currency Radio Pills */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrency('AMD')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11.5px] font-medium transition-all ${
                    currency === 'AMD'
                      ? 'border-[#0077FF] bg-[#EBF3FE] text-[#0077FF]'
                      : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span
                    className={`w-3 h-3 rounded-full border flex items-center justify-center ${
                      currency === 'AMD' ? 'border-[#0077FF]' : 'border-gray-300'
                    }`}
                  >
                    {currency === 'AMD' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0077FF]" />
                    )}
                  </span>
                  <span>֏ AMD</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11.5px] font-medium transition-all ${
                    currency === 'USD'
                      ? 'border-[#0077FF] bg-[#EBF3FE] text-[#0077FF]'
                      : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span
                    className={`w-3 h-3 rounded-full border flex items-center justify-center ${
                      currency === 'USD' ? 'border-[#0077FF]' : 'border-gray-300'
                    }`}
                  >
                    {currency === 'USD' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0077FF]" />
                    )}
                  </span>
                  <span>$ USD</span>
                </button>
              </div>
            </div>

            {/* Delivery Toggle Switch */}
            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <button
                  type="button"
                  role="switch"
                  aria-checked={onlyDelivery}
                  onClick={() => setOnlyDelivery(!onlyDelivery)}
                  className={`relative inline-flex h-4 w-7 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 mt-0.5 ${
                    onlyDelivery ? 'bg-[#0077FF]' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-3 w-3 transform rounded-full bg-white shadow transition duration-200 ${
                      onlyDelivery ? 'translate-x-3' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-[11.5px] text-gray-600 leading-tight">
                  Միայն լիցքավորված հայտարարություններ
                </span>
              </label>
            </div>

            {/* Reset Filters if active */}
            {(selectedSubcategory !== 'all' ||
              selectedLocation !== 'Բոլորը' ||
              minPrice ||
              maxPrice ||
              onlyDelivery ||
              searchQuery) && (
              <button
                onClick={() => {
                  setSelectedSubcategory('all');
                  setSelectedLocation('Բոլորը');
                  setMinPrice('');
                  setMaxPrice('');
                  setOnlyDelivery(false);
                  setSearchQuery('');
                }}
                className="w-full py-1.5 text-[12px] text-[#0077FF] hover:bg-[#EBF3FE] rounded-lg font-medium transition-colors"
              >
                Մաքրել ֆիլտրերը
              </button>
            )}
          </aside>

          {/* RIGHT LISTINGS AREA */}
          <div className="flex-1 w-full">
            {/* Toolbar: View Switcher + Sort + Save Search */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                {/* Grid / List View Buttons */}
                <div className="flex items-center bg-[#F4F5F7] p-0.5 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    title="Ցանցային տեսք"
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-white text-[#0077FF] shadow-xs'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    title="Ցուցակային տեսք"
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === 'list'
                        ? 'bg-white text-[#0077FF] shadow-xs'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <ListIcon className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="appearance-none bg-[#F4F5F7] hover:bg-[#ECEEF1] text-gray-700 text-[12px] font-medium pl-7 pr-7 py-1.5 rounded-lg outline-none cursor-pointer transition-colors"
                  >
                    <option value="default">Ըստ համապատասխանության</option>
                    <option value="price_asc">Գինը՝ աճման կարգով</option>
                    <option value="price_desc">Գինը՝ նվազման կարգով</option>
                  </select>
                  <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Save Search Button */}
              <button
                onClick={() => showToast('Որոնումը պահպանված է')}
                className="flex items-center gap-1.5 bg-[#F4F5F7] hover:bg-[#EBF3FE] text-gray-700 hover:text-[#0077FF] text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors"
              >
                <span>Պահպանել որոնումը</span>
                <Heart className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* --- SECTION 1: TOP LISTINGS (Թոփ հայտարարություններ) --- */}
            {filteredTop.length > 0 && (
              <section className="mb-6">
                <div className="flex items-center gap-1.5 mb-3">
                  <h2 className="text-[14px] font-bold text-[#111827]">
                    Թոփ հայտարարություններ
                  </h2>
                  <span
                    title="Առաջնահերթ ցուցադրվող հայտարարություններ"
                    className="text-gray-400 hover:text-gray-600 cursor-help"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5'
                      : 'flex flex-col gap-3'
                  }
                >
                  {filteredTop.map((item) => (
                    <ListingCard key={item.id} item={item} isTop={true} />
                  ))}
                </div>
              </section>
            )}

            {/* --- PROMO BANNER: Գնեք առաքումով List-ում --- */}
            <div className="my-6 rounded-2xl overflow-hidden bg-gradient-to-r from-[#6D4AFF] via-[#7C5CFF] to-[#936BFF] text-white relative shadow-sm">
              <div className="px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[22px] sm:text-[26px] font-extrabold leading-tight tracking-tight">
                    <span>Գնեք</span>
                    <span className="bg-[#FFE600] text-[#111827] px-2.5 py-0.5 rounded-lg -rotate-1 inline-block shadow-xs">
                      առաքումով
                    </span>
                  </div>
                  <div className="text-[22px] sm:text-[26px] font-extrabold leading-tight mt-0.5 flex items-center gap-2">
                    <span>List-ում</span>
                    <svg
                      className="w-5 h-5 text-[#FFE600] inline"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M4 4l16 6.5-7 2.5-2.5 7L4 4z" />
                    </svg>
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-white/90 font-medium mt-2">
                    Արագ | Անվճար | Ապահով
                  </p>
                </div>

                {/* Stylized Courier Scooter & Box Graphic */}
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <div className="relative flex items-center">
                    {/* Scooter body */}
                    <div className="w-16 h-16 rounded-full bg-[#FFE600]/20 flex items-center justify-center mr-[-12px]">
                      <div className="w-11 h-11 rounded-full bg-[#FFE600] text-[#111827] flex items-center justify-center font-black text-xs shadow-md">
                        24/7
                      </div>
                    </div>
                    {/* Delivery Box with List.am blue emblem */}
                    <div className="w-24 h-20 bg-white rounded-xl shadow-lg border-2 border-gray-100 flex flex-col items-center justify-center p-2 transform rotate-2">
                      <div className="w-9 h-9 rounded-full bg-[#0077FF] flex items-center justify-center shadow-xs">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M6.5 8.5L13 5.5L11.5 11.5L17.5 15.5L11 18.5L12.5 12.5L6.5 8.5Z"
                            fill="white"
                            stroke="white"
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span className="text-[9px] font-bold text-gray-500 mt-1 uppercase tracking-wider">
                        List Առաքում
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle decorative circles */}
              <div className="absolute -right-8 -bottom-10 w-44 h-44 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute right-36 -top-12 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />
            </div>

            {/* --- SECTION 2: REGULAR LISTINGS (Սովորական հայտարարություններ) --- */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[14px] font-bold text-[#111827]">
                  Սովորական հայտարարություններ
                </h2>
                <span className="text-[11.5px] text-gray-400">
                  Ընդամենը՝ {filteredTop.length + filteredRegular.length} հայտարարություն
                </span>
              </div>

              {filteredRegular.length === 0 && filteredTop.length === 0 ? (
                <div className="text-center py-14 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-gray-500 text-[14px] font-medium">
                    Ձեր հարցմանը համապատասխանող հայտարարություններ չեն գտնվել
                  </p>
                  <button
                    onClick={() => {
                      setSelectedSubcategory('all');
                      setSelectedLocation('Բոլորը');
                      setMinPrice('');
                      setMaxPrice('');
                      setOnlyDelivery(false);
                      setSearchQuery('');
                    }}
                    className="mt-3 text-[13px] text-[#0077FF] font-medium hover:underline"
                  >
                    Ցուցադրել բոլոր հայտարարությունները
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5'
                      : 'flex flex-col gap-3'
                  }
                >
                  {filteredRegular.map((item) => (
                    <ListingCard key={item.id} item={item} isTop={false} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* --- LISTING DETAIL MODAL --- */}
      {activeListing && (
        <div
          onClick={() => setActiveListing(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="relative h-72 sm:h-80 bg-gray-100">
              <img
                src={activeListing.image}
                alt={activeListing.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveListing(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
              {activeListing.hasDelivery && (
                <span className="absolute bottom-3 left-3 bg-[#7C5CFF] text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow">
                  Առկա է List Առաքում
                </span>
              )}
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[22px] font-extrabold text-[#111827]">
                    {formatPrice(activeListing)}
                  </div>
                  <h3 className="text-[17px] font-semibold text-gray-800 mt-1">
                    {activeListing.title}
                  </h3>
                </div>
                <button
                  onClick={(e) => toggleFavorite(e, activeListing.id)}
                  className="p-2.5 rounded-full border border-gray-200 hover:bg-gray-50"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites[activeListing.id]
                        ? 'fill-[#FF3B30] text-[#FF3B30]'
                        : 'text-gray-400'
                    }`}
                  />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-gray-500 mt-3 pb-4 border-b border-gray-100">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  {activeListing.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {activeListing.meta}
                </span>
                <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[11.5px]">
                  {activeListing.category}
                </span>
              </div>

              <p className="text-[13.5px] text-gray-600 leading-relaxed mt-4">
                Հայտարարությունը տեղադրված է List.am հարթակում։ Լրացուցիչ հարցերի և մանրամասների համար կարող եք զանգահարել կամ գրել հաղորդագրություն վաճառողին։
              </p>

              <div className="grid grid-cols-2 gap-3 mt-5">
                <button
                  onClick={() => showToast('Հեռախոսահամար՝ +374 (91) 00-00-00')}
                  className="flex items-center justify-center gap-2 bg-[#0077FF] hover:bg-[#0066DB] text-white font-semibold text-[13.5px] py-2.5 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Զանգահարել</span>
                </button>
                <button
                  onClick={() => showToast('Հաղորդագրության պատուհանը բացված է')}
                  className="flex items-center justify-center gap-2 bg-[#EBF3FE] hover:bg-[#DCEAFE] text-[#0077FF] font-semibold text-[13.5px] py-2.5 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Գրել նամակ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TOAST NOTIFICATION --- */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1C212B] text-white text-[13px] font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}