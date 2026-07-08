import React from 'react';

export default function GymPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      
      {/* 1. NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 bg-black/90 sticky top-0 z-50 border-b border-orange-600/20">
        <div className="text-3xl font-black italic tracking-tighter">
          IRON<span className="text-orange-500">FORGE</span>
        </div>
        <div className="hidden md:flex space-x-10 font-bold uppercase text-sm tracking-widest">
          <a href="#" className="hover:text-orange-500 transition">Home</a>
          <a href="#" className="hover:text-orange-500 transition">Programs</a>
          <a href="#" className="hover:text-orange-500 transition">Diet Plan</a>
          <a href="#" className="hover:text-orange-500 transition">Pricing</a>
        </div>
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-2 font-bold skew-x-[-12deg] transition">
          JOIN NOW
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative h-[85vh] flex items-center px-10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80" 
            className="w-full h-full object-cover opacity-50"
            alt="Gym Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-3xl">
          <h2 className="text-orange-500 font-bold tracking-[0.3em] mb-4 uppercase">No Pain, No Gain</h2>
          <h1 className="text-7xl md:text-9xl font-black uppercase leading-none mb-6">
            BUILD YOUR <br /> <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '2px white' }}>BODY</span> SHAPE
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-lg">
            Hum provide karte hain expert trainers aur world-class equipment taaki aap apne fitness goals ko achieve kar sakein.
          </p>
          <div className="flex gap-4">
            <button className="bg-orange-600 px-10 py-4 font-black uppercase hover:bg-orange-700 transition">Get Started</button>
            <button className="border-2 border-white px-10 py-4 font-black uppercase hover:bg-white hover:text-black transition">Learn More</button>
          </div>
        </div>
      </section>

      {/* 3. PROGRAMS / SERVICES */}
      <section className="py-24 px-10 bg-zinc-900">
        <div className="text-center mb-16">
          <h3 className="text-orange-500 font-bold uppercase tracking-widest">Our Programs</h3>
          <h2 className="text-4xl font-black uppercase mt-2">Push Your Limits</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: 'Weight Loss', icon: '🔥', desc: 'Sahi diet aur cardio ke saath fat burn karein.' },
            { title: 'Body Building', icon: '💪', desc: 'Heavy lifting aur muscle growth par focus.' },
            { title: 'Yoga & Flex', icon: '🧘', desc: 'Mental peace aur flexibility ke liye special sessions.' },
            { title: 'Personal Training', icon: '🏆', desc: 'Dedicated trainer sirf aapke liye.' }
          ].map((item, index) => (
            <div key={index} className="bg-zinc-800 p-8 border-b-4 border-transparent hover:border-orange-600 transition group cursor-pointer">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h4 className="text-xl font-bold mb-3 group-hover:text-orange-500 transition">{item.title}</h4>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PRICING SECTION */}
      <section className="py-24 px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Basic Plan */}
            <div className="bg-zinc-900 p-10 rounded-2xl border border-zinc-800 relative overflow-hidden">
              <h4 className="text-2xl font-bold mb-4">Basic Plan</h4>
              <div className="text-5xl font-black mb-6">₹1,999<span className="text-sm text-gray-500 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8 text-gray-400">
                <li>✅ Gym Access (5AM - 10PM)</li>
                <li>✅ Locker Room</li>
                <li>✅ Free Water</li>
                <li className="line-through">❌ Personal Trainer</li>
              </ul>
              <button className="w-full py-3 border border-orange-600 text-orange-600 font-bold hover:bg-orange-600 hover:text-white transition">CHOOSE PLAN</button>
            </div>

            {/* Pro Plan (Highlighted) */}
            <div className="bg-orange-600 p-10 rounded-2xl transform md:scale-110 shadow-2xl relative">
              <div className="absolute top-0 right-0 bg-white text-black text-xs font-black px-4 py-1 uppercase">Best Seller</div>
              <h4 className="text-2xl font-bold mb-4">Pro Plan</h4>
              <div className="text-5xl font-black mb-6">₹3,999<span className="text-sm text-orange-200 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8 text-orange-100">
                <li>✅ 24/7 Gym Access</li>
                <li>✅ Personal Trainer (2 Days)</li>
                <li>✅ Diet Consultation</li>
                <li>✅ Steam Bath Access</li>
              </ul>
              <button className="w-full py-3 bg-white text-orange-600 font-bold hover:bg-black hover:text-white transition">CHOOSE PLAN</button>
            </div>

            {/* Elite Plan */}
            <div className="bg-zinc-900 p-10 rounded-2xl border border-zinc-800">
              <h4 className="text-2xl font-bold mb-4">Elite Plan</h4>
              <div className="text-5xl font-black mb-6">₹5,999<span className="text-sm text-gray-500 font-normal">/month</span></div>
              <ul className="space-y-4 mb-8 text-gray-400">
                <li>✅ All Pro Features</li>
                <li>✅ Dedicated Personal Trainer</li>
                <li>✅ Supplement Guide</li>
                <li>✅ Massage & Spa</li>
              </ul>
              <button className="w-full py-3 border border-orange-600 text-orange-600 font-bold hover:bg-orange-600 hover:text-white transition">CHOOSE PLAN</button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-zinc-950 py-12 px-10 border-t border-zinc-800 text-center">
        <div className="text-3xl font-black italic mb-6">IRON<span className="text-orange-500">FORGE</span></div>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">Train like a beast, look like a beauty. Join the best fitness community in town.</p>
        <div className="flex justify-center gap-6 text-gray-400 mb-8 font-bold uppercase text-xs">
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">Twitter</a>
        </div>
        <div className="text-zinc-700 text-xs">© 2026 IRONFORGE FITNESS. ALL RIGHTS RESERVED.</div>
      </footer>
    </main>
  );
}