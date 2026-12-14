// export default function Kencaxayin() { return (<div style={{ border: '1px solid #ccc', padding: '14px', margin: '10px 0', borderRadius: '8px' }}><h2>Կենցաղային տեխնիկա</h2><p>Պատասխանատու՝ <b>Eduard</b></p></div>); }




















import React, { useState } from "react";

function Kencaxayin() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Բոլորը");
  const [sort, setSort] = useState("Նախնական");
  const [view, setView] = useState("grid");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [favorites, setFavorites] = useState([]);

  const categories = [
    {
      name: "Լվացք և հագուստի խնամք",
      image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400"
    },
    {
      name: "Խոհանոցային տեխնիկա",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400"
    },
    {
      name: "Մաքրող սարքավորումներ",
      image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400"
    },
    {
      name: "Կլիմայական տեխնիկա",
      image: "https://images.unsplash.com/photo-1631545806609-7f6e2f6f5c75?w=400"
    },
    {
      name: "Այլ",
      image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400"
    }
  ];

  const products = [
    {
      id: 1,
      name: "Samsung լվացքի մեքենա",
      price: 145000,
      location: "Երևան",
      date: "Այսօր",
      category: "Լվացք և հագուստի խնամք",
      image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600",
      description: "Նոր վիճակում, երաշխիքով"
    },
    {
      id: 2,
      name: "Bosch սուրճի ապարատ",
      price: 85000,
      location: "Երևան",
      date: "Այսօր",
      category: "Խոհանոցային տեխնիկա",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
      description: "Բարձր որակ, շատ լավ վիճակ"
    },
    {
      id: 3,
      name: "Philips փոշեկուլ",
      price: 65000,
      location: "Աբովյան",
      date: "Երեկ",
      category: "Մաքրող սարքավորումներ",
      image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600",
      description: "Հզոր և հարմարավետ"
    },
    {
      id: 4,
      name: "Օդորակիչ",
      price: 180000,
      location: "Երևան",
      date: "Երեկ",
      category: "Կլիմայական տեխնիկա",
      image: "https://images.unsplash.com/photo-1631545806609-7f6e2f6f5c75?w=600",
      description: "Սառեցում և տաքացում"
    },
    {
      id: 5,
      name: "Էլեկտրական թեյնիկ",
      price: 12000,
      location: "Վանաձոր",
      date: "2 օր առաջ",
      category: "Խոհանոցային տեխնիկա",
      image: "https://images.unsplash.com/photo-1594213114663-d94db9b171c5?w=600",
      description: "Նոր, չօգտագործված"
    },
    {
      id: 6,
      name: "Սառնարան Samsung",
      price: 220000,
      location: "Երևան",
      date: "Այսօր",
      category: "Այլ",
      image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600",
      description: "Գերազանց վիճակում"
    },
    {
      id: 7,
      name: "Միկրոալիքային վառարան",
      price: 35000,
      location: "Երևան",
      date: "Երեկ",
      category: "Խոհանոցային տեխնիկա",
      image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=600",
      description: "Աշխատում է անթերի"
    },
    {
      id: 8,
      name: "Արդուկ Philips",
      price: 18000,
      location: "Գյումրի",
      date: "Այսօր",
      category: "Լվացք և հագուստի խնամք",
      image: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?w=600",
      description: "Շատ լավ վիճակ"
    }
  ];

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(item => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  let filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "Բոլորը" ||
      product.category === category;

    const matchesMin =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMax =
      maxPrice === "" || product.price <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMin &&
      matchesMax
    );
  });

  if (sort === "Էժանից թանկ") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "Թանկից էժան") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const styles = {
    page: {
      background: "#fff",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      color: "#222"
    },

    container: {
      maxWidth: "1220px",
      margin: "auto",
      padding: "0 15px"
    },

    top: {
      background: "#151515",
      color: "white",
      height: "43px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 calc((100% - 1220px) / 2)",
      fontSize: "13px"
    },

    topLinks: {
      display: "flex",
      gap: "25px",
      alignItems: "center"
    },

    header: {
      height: "80px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    },

    logo: {
      fontSize: "39px",
      fontWeight: "bold",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      color: "#111"
    },

    logoIcon: {
      width: "48px",
      height: "48px",
      borderRadius: "50%",
      background: "#087ee9",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "29px"
    },

    headerButtons: {
      display: "flex",
      alignItems: "center",
      gap: "13px"
    },

    button: {
      border: "1px solid #0785ef",
      borderRadius: "30px",
      padding: "11px 23px",
      background: "white",
      color: "#0785ef",
      cursor: "pointer",
      fontSize: "14px"
    },

    blueButton: {
      background: "#087ee9",
      color: "white",
      border: "none",
      borderRadius: "30px",
      padding: "13px 22px",
      cursor: "pointer",
      fontWeight: "bold"
    },

    searchRow: {
      display: "flex",
      gap: "12px",
      marginBottom: "28px"
    },

    categoryButton: {
      background: "#e3f0ff",
      color: "#0785ef",
      border: "none",
      borderRadius: "13px",
      padding: "17px 24px",
      fontSize: "16px",
      cursor: "pointer"
    },

    searchBox: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      background: "#f4f4f4",
      borderRadius: "13px",
      padding: "0 20px"
    },

    searchInput: {
      border: "none",
      outline: "none",
      background: "transparent",
      width: "100%",
      fontSize: "17px",
      padding: "17px"
    },

    breadcrumb: {
      color: "#999",
      fontSize: "13px",
      marginBottom: "12px"
    },

    title: {
      fontSize: "27px",
      marginBottom: "20px",
      fontWeight: "bold"
    },

    categories: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "13px",
      maxWidth: "1010px",
      marginBottom: "27px"
    },

    categoryCard: {
      textAlign: "center",
      cursor: "pointer"
    },

    categoryImage: {
      width: "100%",
      height: "120px",
      objectFit: "cover",
      borderRadius: "15px",
      background: "#f4f4f4"
    },

    categoryName: {
      fontSize: "13px",
      marginTop: "9px",
      lineHeight: "20px"
    },

    divider: {
      border: "none",
      borderTop: "1px solid #eee",
      margin: "25px 0"
    },

    content: {
      display: "grid",
      gridTemplateColumns: "300px 1fr",
      gap: "25px"
    },

    sidebar: {
      paddingRight: "10px"
    },

    sideTitle: {
      fontSize: "17px",
      fontWeight: "bold",
      marginBottom: "15px"
    },

    sideLink: {
      display: "block",
      color: "#333",
      fontSize: "15px",
      padding: "9px 12px",
      cursor: "pointer",
      borderRadius: "7px"
    },

    filterTitle: {
      fontWeight: "bold",
      marginTop: "27px",
      marginBottom: "12px",
      fontSize: "16px"
    },

    filterInput: {
      width: "100%",
      padding: "13px",
      border: "1px solid #eee",
      background: "#f6f6f6",
      borderRadius: "9px",
      boxSizing: "border-box",
      outline: "none",
      marginBottom: "10px"
    },

    toolbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "22px",
      flexWrap: "wrap",
      gap: "12px"
    },

    toolbarButton: {
      background: "#f5f5f5",
      border: "none",
      padding: "12px 15px",
      borderRadius: "9px",
      cursor: "pointer",
      fontSize: "14px"
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
      gap: "18px"
    },

    list: {
      display: "flex",
      flexDirection: "column",
      gap: "15px"
    },

    productCard: {
      border: "1px solid #eee",
      borderRadius: "13px",
      overflow: "hidden",
      background: "white",
      transition: "0.2s"
    },

    productImage: {
      width: "100%",
      height: "190px",
      objectFit: "cover",
      background: "#f5f5f5"
    },

    productInfo: {
      padding: "13px"
    },

    productName: {
      fontSize: "15px",
      fontWeight: "bold",
      marginBottom: "9px"
    },

    price: {
      fontSize: "19px",
      color: "#087ee9",
      fontWeight: "bold",
      marginBottom: "9px"
    },

    description: {
      fontSize: "13px",
      color: "#777",
      marginBottom: "10px"
    },

    productBottom: {
      display: "flex",
      justifyContent: "space-between",
      color: "#999",
      fontSize: "12px"
    },

    favorite: {
      border: "none",
      background: "transparent",
      cursor: "pointer",
      fontSize: "23px",
      float: "right"
    },

    banner: {
      margin: "25px 0",
      minHeight: "210px",
      background: "linear-gradient(110deg, #eaf2ff, #c6ddff)",
      borderRadius: "16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",
      padding: "20px",
      overflow: "hidden"
    },

    bannerTitle: {
      fontSize: "36px",
      fontWeight: "bold",
      color: "#111",
      marginBottom: "12px"
    },

    bannerText: {
      color: "#317ee9",
      fontSize: "27px",
      fontWeight: "bold"
    },

    footer: {
      marginTop: "60px",
      padding: "35px 0",
      background: "#171717",
      color: "white"
    }
  };

  return (
    <div style={styles.page}>

      <div style={styles.top}>
        <div style={styles.topLinks}>
          <span>Ստեղծել էջ իմ խանութի</span>
          <span>Նույնականացում</span>
          <span>List Առաջարկ</span>
          <span>List Գովազդ</span>
        </div>

        <div style={styles.topLinks}>
          <span>Տեղեկանք</span>
          <span>Հետադարձ կապ</span>
          <span>🇦🇲</span>
        </div>
      </div>

      <div style={styles.container}>

        <header style={styles.header}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>✿</div>
            list
          </div>

          <div style={styles.headerButtons}>
            <span style={{ fontSize: "25px", cursor: "pointer" }}>
              ♧
            </span>

            <button style={styles.button}>
              Մուտք
            </button>

            <button style={styles.blueButton}>
              Տեղադրել հայտարարություն
            </button>
          </div>
        </header>

        <div style={styles.searchRow}>
          <button
            style={styles.categoryButton}
            onClick={() => setCategory("Բոլորը")}
          >
            ☰ Բաժիններ
          </button>

          <div style={styles.searchBox}>
            <span style={{ fontSize: "23px", color: "#aaa" }}>
              ⌕
            </span>

            <input
              style={styles.searchInput}
              placeholder="Որոնում"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span style={{ fontSize: "23px", color: "#087ee9" }}>
              📷
            </span>
          </div>
        </div>

        <div style={styles.breadcrumb}>
          Գլխավոր　›　Կենցաղային տեխնիկա
        </div>

        <h1 style={styles.title}>
          Կենցաղային տեխնիկա
        </h1>

        <div style={styles.categories}>
          {categories.map((item, index) => (
            <div
              key={index}
              style={styles.categoryCard}
              onClick={() => setCategory(item.name)}
            >
              <img
                src={item.image}
                alt={item.name}
                style={styles.categoryImage}
              />

              <div style={styles.categoryName}>
                {item.name}
              </div>
            </div>
          ))}
        </div>

        <hr style={styles.divider} />

        <div style={styles.content}>

          <aside style={styles.sidebar}>

            <div style={styles.sideTitle}>
              Կենցաղային տեխնիկա
            </div>

            <div>
              <span
                style={styles.sideLink}
                onClick={() => setCategory("Բոլորը")}
              >
                Բոլորը
              </span>

              {categories.map((item, index) => (
                <span
                  key={index}
                  style={{
                    ...styles.sideLink,
                    background:
                      category === item.name ? "#e7f2ff" : "transparent",
                    color:
                      category === item.name ? "#087ee9" : "#333"
                  }}
                  onClick={() => setCategory(item.name)}
                >
                  {item.name}
                </span>
              ))}
            </div>

            <div style={styles.filterTitle}>
              Տարածաշրջան
            </div>

            <select style={styles.filterInput}>
              <option>Ընտրել</option>
              <option>Երևան</option>
              <option>Արարատ</option>
              <option>Արմավիր</option>
              <option>Կոտայք</option>
              <option>Շիրակ</option>
              <option>Լոռի</option>
            </select>

            <div style={styles.filterTitle}>
              Գին
            </div>

            <input
              style={styles.filterInput}
              type="number"
              placeholder="Նվազագույն գին"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />

            <input
              style={styles.filterInput}
              type="number"
              placeholder="Առավելագույն գին"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />

            <button
              style={{
                ...styles.blueButton,
                width: "100%"
              }}
              onClick={() => {
                setMinPrice("");
                setMaxPrice("");
                setSearch("");
                setCategory("Բոլորը");
              }}
            >
              Մաքրել ֆիլտրերը
            </button>

            <div style={styles.filterTitle}>
              Հայտարարության տեսակ
            </div>

            <label style={{ display: "block", margin: "12px 0" }}>
              <input type="checkbox" /> Վաճառք
            </label>

            <label style={{ display: "block", margin: "12px 0" }}>
              <input type="checkbox" /> Գնում
            </label>

          </aside>

          <main>

            <div style={styles.toolbar}>

              <div style={{ fontWeight: "bold" }}>
                {category === "Բոլորը" ? "Կենցաղային տեխնիկա" : category}
                <div style={{ fontSize: "12px", color: "#999", marginTop: "5px" }}>
                  {filteredProducts.length} հայտարարություն
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>

                <button
                  style={styles.toolbarButton}
                  onClick={() => setView("grid")}
                >
                  ▦
                </button>

                <button
                  style={styles.toolbarButton}
                  onClick={() => setView("list")}
                >
                  ☰
                </button>

                <select
                  style={styles.toolbarButton}
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option>Նախնական</option>
                  <option>Էժանից թանկ</option>
                  <option>Թանկից էժան</option>
                </select>

              </div>
            </div>

            <div style={styles.banner}>
              <div>
                <div style={styles.bannerTitle}>
                  Ներբեռնեք
                </div>

                <div style={styles.bannerText}>
                  մեր հավելվածը
                </div>

                <div style={{ marginTop: "20px" }}>
                  <span style={{
                    background: "#111",
                    color: "white",
                    padding: "10px 15px",
                    borderRadius: "25px",
                    marginRight: "8px"
                  }}>
                    ▶ Google Play
                  </span>

                  <span style={{
                    background: "#8464dd",
                    color: "white",
                    padding: "10px 15px",
                    borderRadius: "25px"
                  }}>
                     App Store
                  </span>
                </div>
              </div>

              <div style={{ fontSize: "85px" }}>
                📱
              </div>

              <div style={{
                background: "white",
                padding: "15px",
                fontSize: "65px",
                borderRadius: "12px"
              }}>
                ▦
              </div>
            </div>

            <h3 style={{ marginBottom: "20px" }}>
              Սովորական հայտարարություններ
            </h3>

            <div
              style={
                view === "grid"
                  ? styles.grid
                  : styles.list
              }
            >

              {filteredProducts.map((product) => (

                <div
                  key={product.id}
                  style={{
                    ...styles.productCard,
                    display: view === "list" ? "flex" : "block"
                  }}
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      ...styles.productImage,
                      width: view === "list" ? "230px" : "100%",
                      height: view === "list" ? "180px" : "190px"
                    }}
                  />

                  <div style={{
                    ...styles.productInfo,
                    flex: 1
                  }}>

                    <button
                      style={styles.favorite}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      {favorites.includes(product.id) ? "❤️" : "♡"}
                    </button>

                    <div style={styles.productName}>
                      {product.name}
                    </div>

                    <div style={styles.price}>
                      {product.price.toLocaleString("en-US")} ֏
                    </div>

                    <div style={styles.description}>
                      {product.description}
                    </div>

                    <div style={styles.productBottom}>
                      <span>{product.location}</span>
                      <span>{product.date}</span>
                    </div>

                  </div>
                </div>

              ))}

            </div>

            {filteredProducts.length === 0 && (
              <div style={{
                textAlign: "center",
                padding: "60px 10px",
                color: "#999"
              }}>
                <div style={{ fontSize: "45px" }}>🔍</div>
                <h3>Հայտարարություններ չեն գտնվել</h3>
                <p>Փորձեք փոխել որոնման պայմանները։</p>
              </div>
            )}

          </main>

        </div>

      </div>

      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={{ fontSize: "30px", fontWeight: "bold" }}>
            ✿ list
          </div>

          <hr style={{ borderColor: "#444", margin: "25px 0" }} />

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "15px"
          }}>
            <span>Մեր մասին</span>
            <span>Օգնություն</span>
            <span>Կապ</span>
            <span>Գովազդ</span>
            <span>© 2026 List</span>
          </div>
        </div>
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
        }

        button, select {
          font-family: inherit;
        }

        button:hover {
          opacity: 0.85;
        }

        .product-card:hover {
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          transform: translateY(-3px);
        }

        @media (max-width: 900px) {
          .sidebar {
            display: none;
          }
        }

        @media (max-width: 650px) {
          .categories {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

    </div>
  );
}

export default Kencaxayin;
