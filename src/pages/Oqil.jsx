import React, { useState, useMemo } from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import studio from '../assets/Artisan woodworking and ceramics workbench in sunlit studio.png'
import sunlitRoom from '../assets/Sunlit minimalist living room with sculpted oak chair and terracotta ceramics.png'
import ground from '../assets/Background+Border.png'
import Icon from '../assets/Background+Border (1).png'
import Icoon from '../assets/Background+Border (2).png'

function OqilHome() {
  const topProducts = products.slice(0, 2)    // 2 ta katta karta (Dandy Chair, Rustic Vase)
  const bottomProducts = products.slice(2, 5) // 3 ta karta (Silky Vase, Lucy Lamp, Poplar Sofa)

  return (
    <div className='bg-[#FDF9F4]'>
      {/* Hero section */}
      <div
        className='my-9 mx-9 min-h-screen bg-cover bg-center bg-no-repeat flex items-start rounded-2xl'
        style={{ backgroundImage: `url("${sunlitRoom}")` }}
      >
        <div className='bg-[#FDF9F4] max-w-md mx-9 my-9 py-7 px-7 rounded-2xl'>
          <p className='text-[#953319] font-bold mb-7'>Autumn Studio Edit</p>
          <h1 className='text-5xl font-serif mb-7'>The furniture brand for the future</h1>
          <p className='font-light mb-2'>
            Timeless European oak joinery, kiln-fired stoneware, and tactile upholstery made to age gracefully in modern homes.
          </p>
          <Link
            to='/oqil/catalog'
            className='inline-block bg-[#953319] text-white py-3 px-5 mt-10 rounded-2xl cursor-pointer hover:bg-[#7a2914] transition'
          >
            Explore collection
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className='my-9 mx-9 grid grid-cols-1 md:grid-cols-3 gap-8'>
        <div className='bg-[#F7F3EE] py-6 px-6 rounded-2xl border border-[#DEC0B9]'>
          <img src={ground} alt="" />
          <h2 className='text-2xl mt-3 mb-2 font-semibold'>Next day as standard</h2>
          <p className='text-sm text-[#40332e]'>Order before 3pm and receive studio-packed pieces the very next day across the UK.</p>
        </div>

        <div className='bg-[#F7F3EE] py-6 px-6 rounded-2xl border border-[#DEC0B9]'>
          <img src={Icon} alt="" />
          <h2 className='text-2xl mt-3 mb-2 font-semibold'>Made by true artisans</h2>
          <p className='text-sm text-[#40332e]'>Handcrafted in small batches by independent ceramicists and timber workshops.</p>
        </div>

        <div className='bg-[#F7F3EE] py-6 px-6 rounded-2xl border border-[#DEC0B9]'>
          <img src={Icoon} alt="" />
          <h2 className='text-2xl mt-3 mb-2 font-semibold'>Recycled packaging</h2>
          <p className='text-sm text-[#40332e]'>We ship exclusively in 100% recycled moulded pulp and unbleached paperboard.</p>
        </div>
      </div>

      {/* Heading */}
      <div className='mt-20 mb-8 mx-9 flex flex-wrap justify-between items-center gap-4'>
        <h2 className='text-3xl font-semibold'>New ceramics & seating</h2>
        <Link
          to='/oqil/catalog'
          className='py-3 px-5 bg-[#EBE8E3] border border-[#DEC0B9] rounded-2xl cursor-pointer hover:bg-[#e0dbd4] transition'
        >
          View full catalog
        </Link>
      </div>

      {/* Top 2 Products */}
      <div className='mx-9 grid grid-cols-1 md:grid-cols-2 gap-8'>
        {topProducts.map((item) => (
          <Link
            key={item.id}
            to={`/oqil/product/${item.id}`}
            className='bg-white rounded-2xl border border-[#DEC0B9] overflow-hidden group hover:shadow-lg transition'
          >
            <div className='h-96 overflow-hidden'>
              <img
                src={item.image}
                alt={item.name}
                className='w-full h-full object-cover group-hover:scale-105 transition duration-500'
              />
            </div>
            <div className='p-5 flex justify-between items-center'>
              <h3 className='text-2xl font-semibold'>{item.name}</h3>
              <span className='font-light text-xl'>£{item.price}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom 3 Products */}
      <div className='mt-12 mx-9 grid grid-cols-1 md:grid-cols-3 gap-8'>
        {bottomProducts.map((item) => (
          <Link
            key={item.id}
            to={`/oqil/product/${item.id}`}
            className='bg-white rounded-2xl border border-[#DEC0B9] overflow-hidden group hover:shadow-lg transition'
          >
            <div className='h-80 overflow-hidden'>
              <img
                src={item.image}
                alt={item.name}
                className='w-full h-full object-cover group-hover:scale-105 transition duration-500'
              />
            </div>
            <div className='p-5 flex justify-between items-center'>
              <h3 className='text-xl font-semibold'>{item.name}</h3>
              <span className='font-light text-lg'>£{item.price}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* London Atelier */}
      <section className="mx-6 my-16 overflow-hidden rounded-2xl border border-[#e8d8d1] bg-[#f1ece7] md:mx-9 md:grid md:grid-cols-2">
        <div className="flex flex-col items-start justify-center px-8 py-10 md:px-10">
          <p className="mb-4 text-sm font-semibold text-[#953319]">Our London Atelier</p>
          <h2 className="mb-4 font-serif text-3xl leading-tight text-[#20201e] md:text-4xl">From a studio in London to a global brand</h2>
          <p className="mb-4 max-w-lg text-base leading-relaxed text-[#40332e]">When we started Avion, the idea was simple: make high quality furniture affordable and available for the everyday home, without compromising on natural materials or honest joinery.</p>
          <p className="mb-6 max-w-lg text-sm leading-relaxed text-[#40332e]">Today, our pieces are shaped by partner workshops across Europe and fired in small kilns so every glaze and grain remains distinct.</p>
          <a href="mailto:hello@avion.example" className="rounded-lg border border-[#dec0b9] bg-white px-4 py-3 text-sm font-semibold">Get in touch</a>
        </div>
        <img src={studio} alt="Artisan working in a sunlit woodworking and ceramics studio" className="h-full min-h-64 w-full object-cover" />
      </section>

      {/* Newsletter */}
      <section className="mx-6 my-16 rounded-2xl border border-[#e8d8d1] bg-[#ede8e3] px-6 py-12 text-center md:mx-9">
        <h2 className="mb-3 font-serif text-3xl text-[#20201e]">Join the club and get the benefits</h2>
        <p className="mx-auto mb-5 max-w-md text-sm leading-relaxed text-[#40332e]">Sign up for our studio journal to receive early access to seasonal ceramic firings, private showroom previews, and new arrivals.</p>
        <form onSubmit={(event) => { event.preventDefault(); window.alert('Thanks for joining the studio list!'); }} className="flex flex-wrap justify-center gap-3">
          <input type="email" required aria-label="Email address" placeholder="your@email.com" className="rounded-lg border border-[#bbaaa2] bg-white px-4 py-3 text-sm" />
          <button type="submit" className="cursor-pointer rounded-lg bg-[#953319] px-5 py-3 text-sm font-semibold text-white">Join the studio list</button>
        </form>
      </section>
    </div>
  )
}



const PRODUCTS = [
  {
    id: 1,
    name: "The Dandy Chair",
    subtitle: "European Oak & Leather",
    price: 250,
    category: "chairs",
    categoryLabel: "Chairs & Sofas",
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80",
    description:
      "Kundalik qulaylik uchun yaratilgan, tabiiy Yevropa eman daraxti va yuqori sifatli charmdan tayyorlangan zamonaviy kreslo.",
    dimensions: "H: 76cm × W: 64cm × D: 72cm",
    material: "Solid European Oak, Full-Grain Leather",
    inStock: true,
  },
  {
    id: 2,
    name: "Rustic Vase Set",
    subtitle: "Kiln-Fired Terracotta",
    price: 155,
    category: "ceramics",
    categoryLabel: "Ceramics",
    image:
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80",
    description:
      "Pechda pishirilgan tabiiy terrakota loyidan qo‘lda yasalgan 3 ta vaza to‘plami. Har bir vaza o‘ziga xos tekstura va rangga ega.",
    dimensions: "H: 18cm / 24cm / 32cm",
    material: "100% Kiln-Fired Terracotta Clay",
    inStock: true,
  },
  {
    id: 3,
    name: "Nordic Oak Table",
    subtitle: "Solid Oiled Oak",
    price: 640,
    category: "tables",
    categoryLabel: "Tables",
    image:
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=900&q=80",
    description:
      "Skandinaviya uslubidagi minimalistik ovqatlanish stoli. Tabiiy moy bilan ishlov berilgan eman yog‘ochidan tayyorlangan.",
    dimensions: "L: 180cm × W: 90cm × H: 75cm",
    material: "Solid Oiled European Oak",
    inStock: true,
  },
  {
    id: 4,
    name: "The Silky Vase",
    subtitle: "Matte Cream Stoneware",
    price: 125,
    category: "ceramics",
    categoryLabel: "Ceramics",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80",
    description:
      "Mat rangli, ipakdek silliq qoplamaga ega keramik vaza. Quruq gullar yoki tirik guldastalar uchun juda mos.",
    dimensions: "H: 28cm × Ø: 14cm",
    material: "Matte Glazed Stoneware",
    inStock: true,
  },
  {
    id: 5,
    name: "The Lucy Lamp",
    subtitle: "Brushed Brass & Linen",
    price: 399,
    category: "lighting",
    categoryLabel: "Lighting",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description:
      "Xonaga iliq va sokin nur taratuvchi stol lampasi. Mis asos va tabiiy zig‘ir matosidan qilingan abajur uyg‘unligi.",
    dimensions: "H: 48cm × Ø: 26cm",
    material: "Brushed Brass, Natural Linen",
    inStock: true,
  },
  {
    id: 6,
    name: "Terracotta Planter Duo",
    subtitle: "Raw Clay & Sand",
    price: 95,
    category: "pots",
    categoryLabel: "Plant pots",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
    description:
      "Xona o‘simliklari uchun havo o‘tkazuvchan ikki dona tuvak to‘plami. Tabiiy qum va loy aralashmasidan tayyorlangan.",
    dimensions: "Ø: 18cm & Ø: 24cm",
    material: "Raw Terracotta & Sand",
    inStock: true,
  },
];

const CATEGORIES = [
  { id: "all", label: "All pieces" },
  { id: "chairs", label: "Chairs & Sofas" },
  { id: "ceramics", label: "Ceramics" },
  { id: "tables", label: "Tables" },
  { id: "lighting", label: "Lighting" },
  { id: "pots", label: "Plant pots" },
];

function OqilCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [activeProduct, setActiveProduct] = useState(null); // Modal uchun
  const [cartCount, setCartCount] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Filtrlash va saralash
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== "all") {
      list = list.filter((item) => item.category === selectedCategory);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [selectedCategory, sortBy]);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <div className="min-h-screen bg-[#faf7f4] text-[#221c18] py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Hero / Header Box */}
        <section className="bg-[#f7f2ed] border border-[#e6dcd4] rounded-[20px] px-6 py-9 sm:px-12 sm:py-11 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-7">
          <div>
            <span className="inline-block text-xs font-semibold text-[#8c2d19] tracking-wide mb-2">
              Catalog Studio Collection
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-tight text-[#221c18] mb-3">
              All pieces
            </h1>
            <p className="max-w-md text-sm text-[#6e635b] leading-relaxed">
              Small-batch ceramics, solid European oak furniture, and warm
              lighting crafted for everyday living.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2">
            {cartCount > 0 && (
              <span className="text-xs font-semibold bg-[#8c2d19] text-white px-3 py-1 rounded-full">
                Cart: {cartCount}
              </span>
            )}
            <span className="text-xs text-[#6e635b] whitespace-nowrap">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "piece" : "pieces"}
            </span>
          </div>
        </section>

        {/* Controls: Categories & Sort */}
        <section className="flex flex-wrap justify-between items-center gap-4 mb-5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#8c2d19] border-[#8c2d19] text-white shadow-sm"
                      : "bg-transparent border-[#e6dcd4] text-[#221c18] hover:border-[#221c18]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 text-xs text-[#6e635b]">
            <label htmlFor="sort-select">Sort by</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#e6dcd4] rounded-lg px-3 py-2 text-xs font-medium text-[#221c18] cursor-pointer focus:outline-none focus:border-[#8c2d19]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </section>

        <hr className="border-t border-[#e6dcd4] mb-7" />

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((item) => (
            <article key={item.id} onClick={() => setActiveProduct(item)} className="group bg-white border border-[#e6dcd4] rounded-[14px] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="w-full aspect-[4/3.4] overflow-hidden bg-[#ece4dc] relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-[#221c18] text-[11px] font-medium px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">Batafsil ko‘rish</span>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-baseline gap-3 mb-1">
                  <h2 className="text-sm font-bold text-[#221c18]">{item.name}</h2>
                  <span className="text-xs font-semibold text-[#221c18] whitespace-nowrap">£{item.price}</span>
                </div>
                <p className="text-[11px] text-[#6e635b]">{item.subtitle}</p>
              </div>
            </article>
          ))}
        </section>
      </div>

      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4" onClick={() => setActiveProduct(null)} >
          <div className="bg-[#faf7f4] border border-[#e6dcd4] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 relative animate-in fade-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()} >

            <button onClick={() => setActiveProduct(null)} aria-label="Yopish" className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 border border-[#e6dcd4] flex items-center justify-center text-[#221c18] hover:bg-[#8c2d19] hover:text-white transition-colors cursor-pointer">✕</button>

            <div className="w-full h-64 md:h-full bg-[#ece4dc]">
              <img src={activeProduct.image} alt={activeProduct.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#8c2d19] mb-2">{activeProduct.categoryLabel}</span>
                <h2 className="font-serif text-3xl text-[#221c18] mb-1">{activeProduct.name}</h2>
                <p className="text-lg font-semibold text-[#221c18] mb-4">£{activeProduct.price}</p>

                <p className="text-sm text-[#6e635b] leading-relaxed mb-5">{activeProduct.description}</p>

                <div className="space-y-2 border-t border-[#e6dcd4] pt-4 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6e635b]">Material:</span>
                    <span className="font-medium text-[#221c18] text-right">{activeProduct.material}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6e635b]">O‘lchami:</span>
                    <span className="font-medium text-[#221c18] text-right">{activeProduct.dimensions}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6e635b]">Holati:</span>
                    <span className="font-medium text-emerald-700"> {activeProduct.inStock ? "Sotuvda mavjud" : "Tugagan"} </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button onClick={handleAddToCart} className="flex-1 bg-[#8c2d19] hover:bg-[#732312] text-white text-xs font-semibold py-3 px-4 rounded-xl transition-colors cursor-pointer" > {addedFeedback ? "✓ Savatga qo‘shildi!" : "Savatga qo‘shish"} </button>
                <button onClick={() => setActiveProduct(null)} className="px-4 py-3 rounded-xl border border-[#e6dcd4] text-xs font-medium text-[#221c18] hover:bg-[#ece4dc] transition-colors cursor-pointer" >Yopish </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductDetail() {
  const { id } = useParams() // URL dan :id ni oladi
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)

  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className='min-h-screen bg-[#FDF9F4] flex flex-col items-center justify-center p-6'>
        <h1 className='text-3xl font-serif mb-4'>Mahsulot topilmadi</h1>
        <button
          onClick={() => navigate(-1)}
          className='bg-[#953319] text-white px-5 py-2.5 rounded-xl cursor-pointer'
        >
          Orqaga qaytish
        </button>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-[#FDF9F4] py-10 px-6 md:px-12'>
      <div className='max-w-5xl mx-auto'>
        <button
          onClick={() => navigate(-1)}
          className='mb-6 text-sm font-medium text-[#953319] hover:underline cursor-pointer'
        >
          ← Orqaga qaytish
        </button>

        <div className='bg-white border border-[#DEC0B9] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2'>
          <div className='h-96 md:h-auto bg-[#ece4dc]'>
            <img
              src={product.image}
              alt={product.name}
              className='w-full h-full object-cover'
            />
          </div>

          <div className='p-8 flex flex-col justify-between'>
            <div>
              <span className='text-xs font-semibold uppercase tracking-wider text-[#953319]'>
                {product.category}
              </span>
              <h1 className='font-serif text-4xl text-[#20201e] mt-2 mb-1'>
                {product.name}
              </h1>
              <p className='text-2xl font-semibold text-[#20201e] mb-5'>
                £{product.price}
              </p>

              <p className='text-sm text-[#40332e] leading-relaxed mb-6'>
                {product.description}
              </p>

              <div className='border-t border-[#e8d8d1] pt-4 space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-[#6e635b]'>Material:</span>
                  <span className='font-medium'>{product.material}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-[#6e635b]'>O‘lchami:</span>
                  <span className='font-medium'>{product.dimensions}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setAdded(true)
                setTimeout(() => setAdded(false), 1500)
              }}
              className='mt-8 w-full bg-[#953319] hover:bg-[#7a2914] text-white font-semibold py-3.5 rounded-xl transition cursor-pointer'
            >
              {added ? '✓ Savatga qo‘shildi!' : 'Savatga qo‘shish'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


export default function Oqil() { return <Routes><Route index element={<OqilHome />} /><Route path='catalog' element={<OqilCatalog />} /><Route path='product/:id' element={<ProductDetail />} /></Routes> }