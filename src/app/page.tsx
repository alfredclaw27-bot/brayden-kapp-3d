"use client";

import { useState } from "react";
import { printItems, categories, difficultyColor, type PrintItem } from "@/lib/prints";

function CategoryBadge({ category }: { category: string }) {
  const colors: Record<string, string> = {
    "Art & Figures": "bg-purple-500/20 text-purple-400 border-purple-500/30",
    "Home & Decor": "bg-amber-500/20 text-amber-400 border-amber-500/30",
    "Functional": "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "Gaming & Geek": "bg-green-500/20 text-green-400 border-green-500/30",
    "Tech & Parts": "bg-slate-500/20 text-slate-400 border-slate-500/30",
    Electronics: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    Custom: "bg-pink-500/20 text-pink-400 border-pink-500/30",
    Calibration: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    "Space & Tech": "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    Jewelry: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${colors[category] || "bg-slate-500/20 text-slate-400"}`}>
      {category}
    </span>
  );
}

function PrintCard({ item }: { item: PrintItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-800">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3">
          <span className={`text-xs px-2 py-1 rounded-full font-semibold border ${difficultyColor[item.difficulty]}`}>
            {item.difficulty}
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="text-xs px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white border border-white/10 font-medium">
            {item.source}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-base text-[var(--text)] group-hover:text-purple-400 transition-colors leading-tight">
            {item.name}
          </h3>
        </div>
        <p className="text-xs text-purple-400 font-medium mb-2">by {item.maker}</p>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2 mb-3">
          {item.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)] mb-3">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            {item.material}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {item.printTime}
          </span>
        </div>

        <CategoryBadge category={item.category} />
      </div>
    </a>
  );
}

function FeaturedCard({ item }: { item: PrintItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex gap-5 p-5 bg-[var(--card)] border border-[var(--border)] rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10"
    >
      <div className="w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-slate-800">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-lg text-[var(--text)] group-hover:text-purple-400 transition-colors leading-tight">
            {item.name}
          </h3>
          <span className={`text-xs px-2 py-1 rounded-full font-semibold border flex-shrink-0 ${difficultyColor[item.difficulty]}`}>
            {item.difficulty}
          </span>
        </div>
        <p className="text-sm text-purple-400 font-medium mb-2">by {item.maker} · {item.source}</p>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2 mb-2">
          {item.description}
        </p>
        <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
          <span>{item.material}</span>
          <span>·</span>
          <span>{item.printTime}</span>
          <span>·</span>
          <CategoryBadge category={item.category} />
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showContact, setShowContact] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const featured = printItems.filter((p) => p.featured);
  const filtered =
    activeCategory === "All"
      ? printItems
      : printItems.filter((p) => p.category === activeCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In production: send via Resend, Formspree, or email
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden px-4 sm:px-6 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20" />
        <div className="absolute inset-0 noise-bg opacity-30" />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Open Source 3D Prints · Custom Creations
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
            <span className="text-[var(--text)]">Brayden Kapp</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              3D Prints
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-xl mx-auto mb-8 leading-relaxed">
            Custom 3D printing for the Clayton area. From open-source designs to fully custom creations — printed, finished, and delivered.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#gallery"
              className="px-8 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base transition-colors shadow-lg shadow-purple-600/25"
            >
              Browse Designs
            </a>
            <button
              onClick={() => setShowContact(true)}
              className="px-8 py-3.5 rounded-xl border border-[var(--border)] hover:border-purple-500/50 text-[var(--text)] font-semibold text-base transition-colors"
            >
              Request a Quote →
            </button>
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="px-4 sm:px-6 py-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
              title: "Custom Printing",
              desc: "Bring your own STL file or idea. We print it in PLA, PETG, ABS, or resin.",
            },
            {
              icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              ),
              title: "Open Source Gallery",
              desc: "20+ popular designs from Thingiverse and Printables, ready to order.",
            },
            {
              icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              ),
              title: "Painting & Finishing",
              desc: "Sand, prime, and paint available. Get print-ready pieces that look professional.",
            },
            {
              icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: "Fast Turnaround",
              desc: "Most prints ready in 1-3 days. Rush orders available.",
            },
          ].map((s) => (
            <div key={s.title} className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-purple-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="font-bold text-base mb-1.5">{s.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED ── */}
      {featured.length > 0 && (
        <section className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">⭐ Featured Designs</h2>
          <div className="space-y-3">
            {featured.map((item) => (
              <FeaturedCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* ── GALLERY ── */}
      <section id="gallery" className="px-4 sm:px-6 py-12 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-1">Design Gallery</h2>
            <p className="text-[var(--text-secondary)] text-sm">
              {printItems.length} open-source designs ready to print. Click any to see the original source.
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeCategory === cat
                  ? "bg-purple-600 border-purple-600 text-white"
                  : "bg-transparent border-[var(--border)] text-[var(--text-secondary)] hover:border-purple-500/50 hover:text-[var(--text)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <PrintCard key={item.id} item={item} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[var(--text-secondary)]">
            <p className="text-lg">No designs in this category yet.</p>
          </div>
        )}
      </section>

      {/* ── MATERIALS ── */}
      <section className="px-4 sm:px-6 py-16 bg-[var(--card)] border-y border-[var(--border)]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">Materials & Capabilities</h2>
          <p className="text-[var(--text-secondary)] text-center mb-10 text-sm">
            We print on Bambu Lab and Prusa machines for consistent, high-quality results.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "PLA", temp: "190-220°C", desc: "Easy, colorful, great for toys and decorations" },
              { name: "PETG", temp: "230-250°C", desc: "Strong, water-resistant, functional parts" },
              { name: "TPU", temp: "220-250°C", desc: "Flexible, ideal for gaskets, straps, cases" },
              { name: "Resin", temp: "UV cure", desc: "Ultra-detailed, perfect for miniatures and jewelry" },
            ].map((m) => (
              <div key={m.name} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-center">
                <div className="text-2xl font-extrabold text-purple-400 mb-1">{m.name}</div>
                <div className="text-xs text-[var(--text-secondary)] mb-2">{m.temp}</div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / CONTACT ── */}
      <section id="contact" className="px-4 sm:px-6 py-16 sm:py-20 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">Ready to print something?</h2>
        <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
          Upload your STL file, pick a design from the gallery, or just describe what you need.
          We&apos;ll get back to you with a price and ETA.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--text)] placeholder-[var(--text-secondary)]/50 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Brayden Kapp"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--text)] placeholder-[var(--text-secondary)]/50 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="you@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">What do you want printed?</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--text)] placeholder-[var(--text-secondary)]/50 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="I want a Flexi Rex printed in glow-in-the-dark PLA, about 15cm tall..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base transition-colors shadow-lg shadow-purple-600/25"
            >
              Send Request →
            </button>
            <p className="text-xs text-center text-[var(--text-secondary)]">
              We typically respond within 24 hours. No commitment required.
            </p>
          </form>
        ) : (
          <div className="py-12 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold mb-2">Request received!</h3>
            <p className="text-[var(--text-secondary)]">
              We&apos;ll get back to you at {formData.email} within 24 hours.
            </p>
          </div>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[var(--border)] py-8 px-4 sm:px-6 text-center">
        <p className="text-sm text-[var(--text-secondary)]">
          © {new Date().getFullYear()} Brayden Kapp 3D Prints · Clayton area · Open-source designs credit their respective creators on Thingiverse & Printables
        </p>
      </footer>
    </div>
  );
}
