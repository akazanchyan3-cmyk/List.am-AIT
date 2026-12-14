const SUBCATEGORIES = [
  { name: 'Կահույք', count: '6,420' },
  { name: 'Խոհանոցային պարագաներ և սպասք', count: '1,850' },
  { name: 'Բույսեր, ծաղիկներ և այգեգործություն', count: '2,140' },
  { name: 'Տան տեքստիլ և գորգեր', count: '1,320' },
  { name: 'Լուսավորություն և ջահեր', count: '940' },
  { name: 'Դեկոր և ինտերիերի պարագաներ', count: '1,110' },
  { name: 'Այգու կահույք և տաղավարներ', count: '681' },
  { name: 'Այլ', count: '500' },
];

const TOP_ITEMS = [
  {
    id: 1,
    price: '165,000 ֏',
    title: 'Անկյունային բազմոց՝ բացվող մեխանիզմով և պահոցով',
    location: 'Երևան › Մալաթիա-Սեբաստիա',
    date: 'Այսօր, 16:45',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    price: '240,000 ֏',
    title: 'Բնական փայտից ճաշասեղան իր 6 աթոռներով (Հաճարենի)',
    location: 'Երևան › Արաբկիր',
    date: 'Այսօր, 15:10',
    urgent: true,
    img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    price: '78,000 ֏',
    title: 'Բենզինային խոտհնձիչ 3.5 ձիաուժ, նոր վիճակում',
    location: 'Կոտայք › Աբովյան',
    date: 'Այսօր, 14:20',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    price: '12,000 ֏',
    title: 'Սենյակային դեկորատիվ բույսեր՝ Ֆիկուս, Մոնստերա',
    location: 'Երևան › Կենտրոն',
    date: 'Այսօր, 13:05',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=80',
  },
];

const REGULAR_ITEMS = [
  {
    id: 5,
    price: '34,000 ֏',
    title: 'Ժամանակակից LED ջահ հեռակառավարման վահանակով',
    location: 'Երևան › Նոր Նորք',
    date: 'Այսօր, 12:30',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    price: '45,000 ֏',
    title: 'Գորգ բրդյա 2x3 մետր, գերազանց պահպանված',
    location: 'Երևան › Աջափնյակ',
    date: 'Երեկ, 21:15',
    urgent: true,
    img: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    price: '52,000 ֏',
    title: 'Չժանգոտվող պողպատից կաթսաների հավաքածու 12 կտոր',
    location: 'Երևան › Շենգավիթ',
    date: 'Երեկ, 19:00',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1584990347449-fd98bc063110?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    price: '115,000 ֏',
    title: 'Այգու ճոճանակ-բազմոց՝ ծածկով, մինչև 300 կգ',
    location: 'Արմավիր › Էջմիածին',
    date: 'Երեկ, 17:40',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 9,
    price: '28,000 ֏',
    title: 'Պատի դեկորատիվ հայելի ոսկեգույն շրջանակով',
    location: 'Երևան › Կենտրոն',
    date: '12 Դեկ, 18:20',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 10,
    price: '39,000 ֏',
    title: 'Գրասենյակային էրգոնոմիկ աթոռ՝ ցանցային մեջքով',
    location: 'Շիրակ › Գյումրի',
    date: '12 Դեկ, 14:10',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 11,
    price: '19,500 ֏',
    title: 'Ծաղկամանների հավաքածու բացօթյա և ներսի համար',
    location: 'Երևան › Դավթաշեն',
    date: '11 Դեկ, 16:00',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 12,
    price: '89,000 ֏',
    title: 'Ննջասենյակի զգեստապահարան հայելիով, շատ տարողունակ',
    location: 'Երևան › Ավան',
    date: '11 Դեկ, 11:25',
    urgent: false,
    img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Tunevaygi() {
  return (
    <div className="min-h-screen bg-[#f4f5f7] text-[#222] text-[14px]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-[1220px] mx-auto px-4 h-[60px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a href="#top" className="text-[26px] font-black tracking-tight">
              <span className="text-[#0066cc]">List</span>
              <span className="text-[#222]">.am</span>
            </a>
            <button className="hidden sm:flex items-center gap-2 bg-[#f0f2f5] hover:bg-gray-200 px-3.5 py-2 rounded-lg text-[13px] font-medium">
              <span>☰</span>
              <span>Բաժիններ</span>
            </button>
          </div>

          <div className="flex-1 max-w-[540px]">
            <div className="relative">
              <input
                type="text"
                placeholder="Որոնել «Տուն և այգի» բաժնում"
                className="w-full h-[38px] bg-[#f0f2f5] rounded-full pl-4 pr-10 text-[13px] outline-none focus:bg-white focus:ring-1 focus:ring-[#0066cc]"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                🔍
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[13px] text-gray-700 hidden md:inline cursor-pointer hover:text-[#0066cc]">
              Իմ էջը
            </span>
            <button className="bg-[#0066cc] hover:bg-[#0052a3] text-white text-[13px] font-medium px-4 py-2 rounded-full">
              Տեղադրել հայտարարություն
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1220px] mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <div className="text-[12px] text-gray-500 flex items-center gap-1.5 mb-2">
          <span className="hover:underline cursor-pointer">Գլխավոր</span>
          <span>›</span>
          <span className="text-gray-800 font-medium">Տուն և այգի</span>
        </div>

        {/* Category Header & Subcategories */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
          <div className="flex items-baseline justify-between mb-3">
            <h1 className="text-[22px] font-bold text-gray-900">Տուն և այգի</h1>
            <span className="text-[13px] text-gray-500">14,960 հայտարարություն</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1.5 pt-3 border-t border-gray-100">
            {SUBCATEGORIES.map((sub) => (
              <a
                key={sub.name}
                href="#sub"
                className="flex items-center justify-between py-1 px-1.5 rounded hover:bg-gray-50 text-[13px] text-gray-700 hover:text-[#0066cc]"
              >
                <span className="truncate pr-2">{sub.name}</span>
                <span className="text-[11px] text-gray-400">{sub.count}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Sidebar + Listings */}
        <div className="flex flex-col lg:flex-row gap-4 items-start">
          {/* Left Filter Box */}
          <aside className="w-full lg:w-[245px] shrink-0 bg-white rounded-xl border border-gray-200 p-3.5 space-y-4">
            <div>
              <div className="text-[12px] font-semibold text-gray-700 mb-1.5">Տարածաշրջան</div>
              <select className="w-full h-[34px] bg-[#f7f8fa] border border-gray-200 rounded-lg px-2.5 text-[13px] outline-none">
                <option>Բոլոր տարածաշրջանները</option>
                <option>Երևան</option>
                <option>Կոտայք</option>
                <option>Արմավիր</option>
                <option>Շիրակ</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[12px] font-semibold text-gray-700">Գին</span>
                <div className="flex border border-gray-200 rounded overflow-hidden text-[11px]">
                  <span className="bg-[#0066cc] text-white px-2 py-0.5 font-medium">֏ AMD</span>
                  <span className="bg-gray-50 text-gray-600 px-2 py-0.5">$ USD</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="text"
                  placeholder="Սկսած"
                  className="w-full h-[34px] bg-[#f7f8fa] border border-gray-200 rounded-lg px-2.5 text-[13px] outline-none"
                />
                <input
                  type="text"
                  placeholder="Մինչև"
                  className="w-full h-[34px] bg-[#f7f8fa] border border-gray-200 rounded-lg px-2.5 text-[13px] outline-none"
                />
              </div>
            </div>

            <div>
              <div className="text-[12px] font-semibold text-gray-700 mb-1.5">Վիճակ</div>
              <div className="grid grid-cols-3 gap-1 bg-[#f0f2f5] p-1 rounded-lg text-[12px] text-center">
                <span className="bg-white py-1 rounded font-medium shadow-2xs">Բոլորը</span>
                <span className="py-1 text-gray-600">Նոր</span>
                <span className="py-1 text-gray-600">Օգտ.</span>
              </div>
            </div>

            <div>
              <div className="text-[12px] font-semibold text-gray-700 mb-1.5">Հայտարարող</div>
              <div className="space-y-1.5 text-[13px] text-gray-700">
                <label className="flex items-center gap-2">
                  <input type="radio" name="owner" defaultChecked />
                  <span>Բոլորը</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="owner" />
                  <span>Անհատ</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="owner" />
                  <span>Խանութ / Ընկերություն</span>
                </label>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100 space-y-2 text-[13px] text-gray-700">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked />
                <span>Միայն նկարներով</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Առաքման հնարավորությամբ</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span>Շտապ վաճառք</span>
              </label>
            </div>
          </aside>

          {/* Right Feed */}
          <div className="flex-1 w-full space-y-4">
            {/* Sort bar */}
            <div className="bg-white rounded-xl border border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[13px]">
                <span className="text-gray-500">Դասավորել՝</span>
                <select className="font-medium text-gray-800 bg-transparent outline-none">
                  <option>Ըստ համապատասխանության</option>
                  <option>Գինը՝ աճման կարգով</option>
                  <option>Գինը՝ նվազման կարգով</option>
                </select>
              </div>
              <div className="flex items-center gap-1 bg-[#f0f2f5] p-1 rounded-lg text-xs">
                <span className="bg-white text-[#0066cc] px-2 py-1 rounded shadow-2xs">▦</span>
                <span className="text-gray-500 px-2 py-1">☰</span>
              </div>
            </div>

            {/* TOP Listings Block */}
            <div className="bg-[#fffdf5] border border-[#f5e3a3] rounded-xl p-3.5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[13px] font-bold text-gray-800">
                  Առաջարկվող հայտարարություններ
                </span>
                <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                  TOP
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {TOP_ITEMS.map((item) => (
                  <Card key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Regular Listings Block */}
            <div className="bg-white border border-gray-200 rounded-xl p-3.5">
              <div className="text-[13px] font-bold text-gray-800 mb-3">Հայտարարություններ</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {REGULAR_ITEMS.map((item) => (
                  <Card key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Card({ item }) {
  return (
    <div className="group bg-white rounded-lg border border-gray-200/90 overflow-hidden cursor-pointer hover:shadow-sm transition flex flex-col">
      <div className="relative h-36 bg-gray-100 overflow-hidden">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {item.urgent && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            Շտապ
          </span>
        )}
        <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center text-gray-500 text-xs shadow-2xs">
          ♡
        </span>
      </div>

      <div className="p-2.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[15px] font-bold text-gray-900 mb-0.5">{item.price}</div>
          <h3 className="text-[13px] text-gray-800 group-hover:text-[#0066cc] line-clamp-2 leading-snug mb-2">
            {item.title}
          </h3>
        </div>
        <div className="text-[11px] text-gray-400 pt-1.5 border-t border-gray-100">
          <div className="truncate">{item.location}</div>
          <div>{item.date}</div>
        </div>
      </div>
    </div>
  );
}