import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-slate-900 font-sans">
      
      {/* 1. NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <span className="text-2xl font-bold tracking-tight text-blue-900">Travel<span className="text-blue-600">Go</span></span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium text-gray-600">
          <a href="#" className="hover:text-blue-600 transition">Destinations</a>
          <a href="#" className="hover:text-blue-600 transition">Hotels</a>
          <a href="#" className="hover:text-blue-600 transition">Flights</a>
          <a href="#" className="hover:text-blue-600 transition">Bookings</a>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition shadow-md">
          Login
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')] bg-cover bg-center opacity-60"></div>
        <div className="relative z-20 text-center px-4">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg">
            Duniya Dekho, <span className="text-blue-400">Hamare Saath</span>
          </h2>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90">
            Discover the most beautiful places on earth with our exclusive holiday packages.
          </p>
          
          {/* Search Bar */}
          <div className="bg-white/95 backdrop-blur-sm p-3 rounded-2xl flex flex-col md:flex-row gap-3 text-black shadow-2xl max-w-4xl mx-auto">
            <div className="flex-1 flex flex-col items-start px-4 border-r border-gray-200">
              <label className="text-xs font-bold text-gray-400 uppercase">Location</label>
              <input type="text" placeholder="Where to?" className="w-full outline-none py-1 bg-transparent" />
            </div>
            <div className="flex-1 flex flex-col items-start px-4 border-r border-gray-200">
              <label className="text-xs font-bold text-gray-400 uppercase">Check In</label>
              <input type="date" className="w-full outline-none py-1 bg-transparent text-gray-500" />
            </div>
            <div className="flex-1 flex flex-col items-start px-4">
              <label className="text-xs font-bold text-gray-400 uppercase">Guests</label>
              <select className="w-full outline-none py-1 bg-transparent text-gray-500">
                <option>2 Adults, 1 Room</option>
                <option>1 Adult</option>
              </select>
            </div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-bold transition-all transform hover:scale-105">
              Search Now
            </button>
          </div>
        </div>
      </section>

      {/* 3. POPULAR DESTINATIONS */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h3 className="text-4xl font-bold text-slate-900">Popular Destinations</h3>
            <p className="text-gray-500 mt-2">Handpicked locations for your next adventure.</p>
          </div>
          <button className="text-blue-600 font-bold hover:underline">View All →</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Card 1: Paris */}
          <div className="group rounded-3xl overflow-hidden shadow-lg bg-white transition hover:-translate-y-2">
            <div className="relative h-64">
              <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80" alt="Paris" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold">₹45,000</span>
            </div>
            <div className="p-6">
              <h4 className="text-2xl font-bold">Paris, France</h4>
              <p className="text-gray-500 mt-2">Experience the city of lights and iconic landmarks.</p>
              <button className="mt-4 w-full border border-blue-600 text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition">Book Now</button>
            </div>
          </div>

          {/* Card 2: Bali */}
          <div className="group rounded-3xl overflow-hidden shadow-lg bg-white transition hover:-translate-y-2">
            <div className="relative h-64">
              <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80" alt="Bali" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold">₹32,000</span>
            </div>
            <div className="p-6">
              <h4 className="text-2xl font-bold">Bali, Indonesia</h4>
              <p className="text-gray-500 mt-2">Relax in tropical paradise and crystal clear waters.</p>
              <button className="mt-4 w-full border border-blue-600 text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition">Book Now</button>
            </div>
          </div>

          {/* Card 3: Dubai */}
          <div className="group rounded-3xl overflow-hidden shadow-lg bg-white transition hover:-translate-y-2">
            <div className="relative h-64">
              <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80" alt="Dubai" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold">₹55,000</span>
            </div>
            <div className="p-6">
              <h4 className="text-2xl font-bold">Dubai, UAE</h4>
              <p className="text-gray-500 mt-2">Explore the height of luxury and desert adventures.</p>
              <button className="mt-4 w-full border border-blue-600 text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition">Book Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer className="bg-slate-900 text-white py-16 px-8 mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold">TravelGo</h1>
            <p className="text-gray-400">Making your travel dreams come true since 2024.</p>
          </div>
          <div>
            <h5 className="font-bold text-lg mb-4">Quick Links</h5>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Destinations</a></li>
              <li><a href="#" className="hover:text-white transition">Offers</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-lg mb-4">Support</h5>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-lg mb-4">Newsletter</h5>
            <div className="flex gap-2">
              <input type="email" placeholder="Email..." className="bg-slate-800 p-2 rounded w-full border border-slate-700 outline-none focus:border-blue-500" />
              <button className="bg-blue-600 px-4 py-2 rounded font-bold">Join</button>
            </div>
          </div>
        </div>
        <div className="text-center mt-12 pt-8 border-t border-slate-800 text-white-500">
          © 2026 TravelGo. Made with ❤️ for Travel.
        </div>
      </footer>
    </main>
  );
}