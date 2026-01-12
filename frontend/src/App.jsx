import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import axios from 'axios';
import {
  CheckCircle2,
  ArrowLeft,
  ShoppingCart,
  Sparkles,
  ShieldCheck,
  Truck,
  Zap,
  Github,
  Twitter,
  Instagram,
  Facebook,
  Menu,
  X,
  User,
  Search,
  Heart
} from 'lucide-react';
import ProductCard from './components/ProductCard';
import CheckoutForm from './components/CheckoutForm';

const stripePromise = loadStripe("pk_test_51SohyURrcQ7Il8Ku3pWHyVnUl1g6bdDn6mWqfGL5cx9Z5R6Z5BZkCszrtEMxLLTPgOFh2ybQ3UeicBqI6VQd9gjP00hAk697V3");

const products = [
  {
    id: 1,
    name: "Classic White Tee",
    price: 25,
    description: "Premium heavyweight cotton with a tailored modern fit.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
    bestSeller: true,
    category: "Apparel"
  },
  {
    id: 2,
    name: "Midnight Hoodie",
    price: 55,
    description: "Ultra-soft interior with reinforced stitching for longevity.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop",
    category: "Apparel"
  },
  {
    id: 3,
    name: "Minimalist Mug",
    price: 15,
    description: "Sleek matte ceramic design for your morning flow.",
    image: "https://images.unsplash.com/photo-1517254456976-ee8682099819?q=80&w=1000&auto=format&fit=crop",
    category: "Store"
  },
  {
    id: 4,
    name: "Tech Backpack",
    price: 89,
    description: "Waterproof shell with smart organization for your gear.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop",
    bestSeller: true,
    category: "Accessories"
  },
  {
    id: 5,
    name: "Urban Snapback",
    price: 28,
    description: "Versatile style with adjustable premium clasp.",
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=1000&auto=format&fit=crop",
    category: "Accessories"
  },
  {
    id: 6,
    name: "Leather Journal",
    price: 32,
    description: "Hand-stitched leather cover with acid-free ivory paper.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1000&auto=format&fit=crop",
    category: "Store"
  }
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentStatus, setPaymentStatus] = useState('initial');
  const [filter, setFilter] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.category === filter);

  const handleBuy = async (product) => {
    try {
      setSelectedProduct(product);
      setPaymentStatus('processing');
      const response = await axios.post("http://localhost:3000/create-payment-intent", {
        amount: product.price * 100,
        currency: "usd"
      });
      setClientSecret(response.data.clientSecret);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Error creating payment intent:", error);
      alert("Failed to connect to backend server. Make sure it's running on port 3000.");
      setPaymentStatus('initial');
    }
  };

  const handleBack = () => {
    setSelectedProduct(null);
    setClientSecret("");
    setPaymentStatus('initial');
  };

  const onSuccess = () => {
    setPaymentStatus('success');
  };

  const appearance = {
    theme: 'stripe',
    variables: {
      colorPrimary: '#000000',
    },
  };
  const options = {
    clientSecret,
    appearance,
  };

  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
        <div className="bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.1)] p-12 max-w-lg w-full text-center space-y-8 animate-in zoom-in duration-700">
          <div className="flex justify-center relative">
            <div className="absolute inset-0 bg-green-100 blur-3xl rounded-full scale-150 opacity-50" />
            <CheckCircle2 className="w-24 h-24 text-green-500 relative animate-float transition-all" />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Success!</h1>
            <p className="text-gray-500 text-lg">
              Your order for the <span className="text-black font-bold">{selectedProduct?.name}</span> is being prepared.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl flex items-center justify-between text-left">
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Order ID</p>
              <p className="text-sm font-mono text-gray-700">#STR-{Math.floor(Math.random() * 100000).toString(16).toUpperCase()}</p>
            </div>
            <ShieldCheck className="text-blue-500" size={24} />
          </div>
          <button
            onClick={handleBack}
            className="w-full bg-black hover:bg-gray-800 text-white font-bold py-5 rounded-3xl transition-all shadow-2xl hover:shadow-black/20 flex items-center justify-center gap-3 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  if (selectedProduct && clientSecret) {
    return (
      <div className="bg-white min-h-screen animate-in fade-in duration-500">
        <Elements options={options} stripe={stripePromise}>
          <CheckoutForm
            product={selectedProduct}
            clientSecret={clientSecret}
            onCancel={handleBack}
            onSuccess={onSuccess}
          />
        </Elements>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans pb-0">
      {/* Header / Navbar */}
      <header className="glass fixed top-0 inset-x-0 z-[100] border-b border-gray-100 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:rotate-12 transition-transform">V</div>
            <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">Vault</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {['Market', 'Arrivals', 'Curated', 'Support'].map((item) => (
              <button key={item} className="text-sm font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-widest">{item}</button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="hidden sm:flex p-3 text-gray-400 hover:text-black transition-colors"><Search size={20} /></button>
            <button className="hidden sm:flex p-3 text-gray-400 hover:text-black transition-colors"><Heart size={20} /></button>
            <div className="w-[1px] h-6 bg-gray-200 mx-2 hidden sm:block"></div>
            <button className="bg-black text-white px-6 py-2.5 rounded-2xl font-bold text-sm shadow-xl shadow-black/10 hover:bg-gray-800 transition-all flex items-center gap-2">
              <User size={16} />
              <span className="hidden md:inline">Profile</span>
            </button>
            <button className="lg:hidden p-2 text-black ml-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-white pt-24 px-6 animate-in slide-in-from-top duration-300 lg:hidden">
          <nav className="flex flex-col gap-8">
            {['Market', 'Arrivals', 'Curated', 'Support'].map((item) => (
              <button key={item} className="text-3xl font-black text-gray-900 text-left uppercase tracking-tighter border-b border-gray-100 pb-4">{item}</button>
            ))}
          </nav>
        </div>
      )}

      {/* Hero Section */}
      <section className="pt-24 px-6 mb-24 max-w-[1400px] mx-auto">
        <div className="relative h-[85vh] w-full rounded-[3rem] overflow-hidden bg-black flex items-center shadow-3xl">
          <img
            src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=2070&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover opacity-70 scale-105 group-hover:scale-100 transition-transform duration-1000"
            alt="Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />

          <div className="relative z-10 w-full lg:w-3/5 pl-8 lg:pl-24 pr-8 space-y-10">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-full border border-white/20 animate-float text-white">
              <Sparkles size={18} className="text-yellow-400" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase">Season Drop 2026 // Active</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9] uppercase">
              Elevated <br /> <span className="text-gray-400">Essential</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl font-medium leading-relaxed">
              Where high-tier aesthetics meet daily utility. Minimalist design reinvented for the modern professional.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <button className="bg-white text-black px-10 py-5 rounded-[2rem] font-black text-lg hover:bg-gray-200 transition-all flex items-center gap-3 group">
                Explore Market
                <Zap size={20} fill="currentColor" className="group-hover:rotate-12 transition-transform" />
              </button>
              <div className="flex -space-x-3 items-center">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-black overflow-hidden shadow-xl">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                  </div>
                ))}
                <span className="text-white/60 text-sm font-bold ml-6 uppercase tracking-widest">+12k joined</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-6">
        {/* Features Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            { icon: ShieldCheck, title: "Vault Security", desc: "Encryption layer powered by Stripe Finance." },
            { icon: Truck, title: "Global Network", desc: "Priority dispatch to 45+ logistics hubs world-wide." },
            { icon: Zap, title: "Instant Access", desc: "Digital verification for all physical assets." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-12 rounded-[2.5rem] border border-gray-100 flex flex-col items-center text-center space-y-6 hover:shadow-2xl transition-all group">
              <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all duration-700 shadow-inner">
                <item.icon size={36} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black tracking-tight">{item.title}</h3>
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest px-4">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Product System */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-16 px-4">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-gray-900 uppercase">Collection</h2>
              <div className="h-2 w-24 bg-black rounded-full" />
            </div>
            <div className="flex items-center gap-4 bg-gray-100/50 p-2 rounded-[2.5rem] border border-gray-200 overflow-x-auto no-scrollbar">
              {['All', 'Apparel', 'Accessories', 'Store'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-10 py-4 rounded-[2rem] font-black transition-all text-xs uppercase tracking-widest whitespace-nowrap ${filter === cat ? 'bg-black text-white shadow-2xl shadow-black/20 scale-105' : 'text-gray-400 hover:text-black hover:bg-white'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onBuy={handleBuy}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Newsletter Section */}
      <section className="bg-black py-24 px-6 md:px-12 mx-6 rounded-[3.5rem] mb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full" />
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-tight">
            Don't miss the next <br /> limited edition drop.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto bg-white/10 p-3 rounded-[2.5rem] border border-white/20 backdrop-blur-md">
            <input type="email" placeholder="Your best email..." className="bg-transparent flex-grow px-8 py-4 text-white placeholder:text-gray-500 focus:outline-none font-bold tracking-widest text-sm" />
            <button className="bg-white text-black px-10 py-4 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all active:scale-95 shadow-xl">Join Now</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50/50 border-t border-gray-100 pt-32 pb-12 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-5 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center text-white font-black text-xl">V</div>
                <span className="text-2xl font-black tracking-tighter uppercase">Vault Premium</span>
              </div>
              <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-md">
                We craft essential items for the digital generation. Merging utility with high-tier aesthetic since 2026.
              </p>
              <div className="flex gap-4">
                {[Twitter, Instagram, Github, Facebook].map((Icon, i) => (
                  <button key={i} className="w-14 h-14 rounded-[1.5rem] bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all shadow-sm hover:shadow-xl hover:-translate-y-1"><Icon size={24} /></button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-8">
              <h4 className="font-black text-sm uppercase tracking-[0.2em] text-gray-900 border-l-4 border-black pl-4">Supply</h4>
              <ul className="space-y-4 text-gray-400 text-sm font-bold uppercase tracking-widest">
                <li><button className="hover:text-black transition-colors">All drops</button></li>
                <li><button className="hover:text-black transition-colors">Apparel</button></li>
                <li><button className="hover:text-black transition-colors">Accessories</button></li>
                <li><button className="hover:text-black transition-colors">Archive</button></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-8">
              <h4 className="font-black text-sm uppercase tracking-[0.2em] text-gray-900 border-l-4 border-black pl-4">Company</h4>
              <ul className="space-y-4 text-gray-400 text-sm font-bold uppercase tracking-widest">
                <li><button className="hover:text-black transition-colors">Story</button></li>
                <li><button className="hover:text-black transition-colors">Studio</button></li>
                <li><button className="hover:text-black transition-colors">Ethics</button></li>
                <li><button className="hover:text-black transition-colors">Journal</button></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-8">
              <h4 className="font-black text-sm uppercase tracking-[0.2em] text-gray-900 border-l-4 border-black pl-4">Support</h4>
              <ul className="space-y-4 text-gray-400 text-sm font-bold uppercase tracking-widest">
                <li><button className="hover:text-black transition-colors">Track Order</button></li>
                <li><button className="hover:text-black transition-colors">Returns</button></li>
                <li><button className="hover:text-black transition-colors">Contact</button></li>
                <li className="flex items-center gap-2 text-black"><Zap size={14} fill="currentColor" /> Priority Support</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">© 2026 Vault Premium. Built for the future.</p>
            <div className="flex gap-10">
              {['Privacy', 'Terms', 'Cookies'].map(link => (
                <button key={link} className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] hover:text-black transition-colors">{link}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
