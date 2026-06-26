import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [formData, setFormData] = useState({ name: '', phone: '', propertyId: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetch('/api/properties')
      .then(res => res.json())
      .then(data => setProperties(data || []))
      .catch(err => console.error("Database connection fault:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', propertyId: '', message: '' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen selection:bg-orange-500 selection:text-white">
      <Head>
        <title>Om Bapu Property Dealers | Premium Dashboard</title>
        <script src="https://cdn.tailwindcss.com"></script>
      </Head>

      <header className="border-b border-slate-800 backdrop-blur-md sticky top-0 bg-slate-950/80 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-wider text-orange-500">🕉️ OM BAPU</span>
            <span className="text-xs tracking-widest text-slate-400 font-mono">PROPERTY DEALERS</span>
          </div>
          <a href="tel:+919306247824" className="bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition shadow-lg shadow-orange-600/20">
            📞 +91 9306247824
          </a>
        </div>
      </header>

      <section className="relative max-w-7xl mx-auto px-6 py-20 text-center space-y-6">
        <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-orange-400 font-mono">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span>30+ Years of Established Market Trust</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
          Om Bapu Luxury Portfolios
        </h1>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-lg font-mono text-slate-400 mb-8 flex items-center gap-2">
          <span className="w-1.5 h-3 bg-orange-500 inline-block"></span>
          AVAILABLE REAL ESTATE INVENTORY ({properties.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((item) => (
            <div key={item.id} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-500/40 transition">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded font-mono">{item.type}</span>
                  <span className="text-xl font-black text-orange-400 font-mono">{item.price}</span>
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <div className="mt-4 space-y-1 text-xs text-slate-400 font-mono">
                  <p>SECTOR/BUILDER: {item.location}</p>
                  <p>DIMENSIONS: {item.size}</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60">
                <a 
                  href={`https://wa.me/919306247824?text=Hello%20Om%20Bapu,%20I'm%20inquiring%20about%20the%20${item.size}%20${item.type}%20at%20${item.location}`}
                  target="_blank" rel="noreferrer" 
                  className="text-xs text-orange-500 font-bold tracking-wider hover:underline"
                >
                  ACQUIRE VIA WHATSAPP &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-6">Request Secured Transaction Coordinates</h2>
          {submitted ? (
            <div className="bg-emerald-950/40 border border-emerald-500/50 text-emerald-400 p-4 rounded-xl text-center text-sm font-mono">
              ✔ Inquiry logged in primary database. Desk processing initiated.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-slate-300">
              <input 
                type="text" placeholder="Full Name" required 
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 outline-none"
              />
              <input 
                type="tel" placeholder="Contact Mobile" required 
                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 outline-none"
              />
              <button type="submit" className="w-full bg-orange-600 hover:bg-orange-500 text-white font-mono font-bold py-3 rounded-xl text-sm transition">
                TRANSMIT SECURE REGISTRY DEMAND
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
