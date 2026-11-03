import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, ShieldCheck, Wrench, Armchair, Wallet, ArrowRight, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import houses from '../data/houses';
import RoomCard from '../components/RoomCard';
import HouseCard from '../components/HouseCard';

// Area shortcuts feed the existing room search (matches house names).
const AREAS = ['Kangkar Pulai', 'Pulai Utama', 'Pulai Flora', 'Villa Krystal', 'Plentong'];

const TRUST = [
  { icon: ShieldCheck, title: 'Real listings', desc: 'Every photo is of the actual room. You deal with us directly, with no agent fees.' },
  { icon: Wrench, title: 'Repairs handled', desc: 'Report a fault on WhatsApp and our team arranges the fix.' },
  { icon: Armchair, title: 'Furnished', desc: 'Bed, wardrobe and study space are ready when you arrive.' },
  { icon: Wallet, title: 'One-month deposit', desc: 'Move in with a deposit of just one month’s rent.' },
];

export default function Home() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(searchQuery.trim() ? `/rooms?search=${encodeURIComponent(searchQuery.trim())}` : '/rooms');
  };

  const allRooms = houses.flatMap((house) =>
    house.rooms.map((room) => ({
      ...room,
      houseId: house.id,
      houseCode: house.code,
      houseName: house.name,
    }))
  );

  const availableRooms = allRooms.filter((room) => room.availability === 'Available');
  const cheapest = availableRooms.length ? Math.min(...availableRooms.map((r) => r.price)) : null;
  // Hero mosaic: photos of rooms that are free right now, one per house (big tile first).
  const heroPhotos = availableRooms
    .filter((room, i, list) => room.images[0] && list.findIndex((r) => r.houseId === room.houseId) === i)
    .slice(0, 3);

  // One orchestrated entrance for the photo mosaic; skipped when the visitor prefers reduced motion.
  const tileMotion = (i) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.96 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <div className="space-y-20 sm:space-y-24 pb-20">

      {/* 1. HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          <div className="lg:col-span-6">
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold text-sage-800 tracking-tight leading-[1.05]">
              Furnished rooms near UTM{cheapest ? `, from RM${cheapest} a month` : ''}.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-charcoal-600 font-light leading-relaxed max-w-xl">
              {houses.length} shared houses across Skudai, Kangkar Pulai, Selesa Jaya and Masai. Pick a room, then ask us on WhatsApp whether it is still free.
            </p>

            <form onSubmit={handleSearchSubmit} role="search" className="mt-8 max-w-xl">
              <label htmlFor="home-search" className="sr-only">Search rooms by area, house or room type</label>
              <div className="flex flex-col sm:flex-row gap-2 bg-white p-2 rounded-2xl border border-cream-300 shadow-sm focus-within:border-sage-400 transition-colors">
                <div className="relative flex-grow">
                  <Search aria-hidden="true" className="w-5 h-5 text-sage-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="home-search"
                    type="search"
                    placeholder="Area, house or room type"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-12 pl-11 pr-3 bg-transparent text-charcoal placeholder-charcoal-400 focus:outline-none text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm px-6 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Search rooms
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-sm text-charcoal-500 mr-1">Popular areas</span>
              {AREAS.map((area) => (
                <Link
                  key={area}
                  to={`/rooms?search=${encodeURIComponent(area)}`}
                  className="inline-flex items-center h-10 px-4 rounded-full border border-sage-200 bg-white text-sm text-sage-700 hover:border-sage-400 hover:bg-sage-50 transition-colors"
                >
                  {area}
                </Link>
              ))}
            </div>
          </div>

          {/* Photo mosaic + live availability */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-5 grid-rows-2 gap-3 h-[320px] sm:h-[440px] lg:h-[520px]">
              {heroPhotos.map((room, i) => (
                <motion.div
                  key={room.id}
                  {...tileMotion(i)}
                  className={`relative overflow-hidden rounded-3xl bg-cream-200 ${
                    i === 0 ? 'col-span-3 row-span-2' : 'col-span-2'
                  }`}
                >
                  <img
                    src={room.images[0]}
                    alt={`${room.roomNo} at ${room.houseCode}`}
                    width={i === 0 ? 600 : 400}
                    height={i === 0 ? 800 : 400}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-white/90 text-sage-800 text-xs font-medium px-2.5 py-1 rounded-full">
                    {room.houseCode} · RM{room.price}
                  </span>
                </motion.div>
              ))}
            </div>

            <a
              href="#available"
              className="absolute -bottom-5 left-4 sm:left-auto sm:right-6 bg-sage-800 hover:bg-sage-700 text-white rounded-2xl pl-5 pr-6 py-4 shadow-xl transition-colors"
            >
              <span className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold leading-none">{availableRooms.length}</span>
                <span className="text-sm text-sage-100">{availableRooms.length === 1 ? 'room' : 'rooms'} available now</span>
              </span>
              {cheapest && <span className="block mt-1 text-xs text-sage-200">Starting from RM{cheapest} a month</span>}
            </a>
          </div>
        </div>
      </section>

      {/* 2. AVAILABLE NOW */}
      <section id="available" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-sage-800 tracking-tight">
              Available now
            </h2>
            <p className="text-sm sm:text-base text-charcoal-500 font-light mt-2 max-w-xl">
              Rooms you can move into soon. Twin rooms show the price for the single bed that is free.
            </p>
          </div>
          <Link
            to="/rooms"
            className="group inline-flex items-center gap-1.5 font-semibold text-sm text-terracotta-600 hover:text-terracotta-700 min-h-[44px]"
          >
            <span>Browse all {allRooms.length} rooms</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {availableRooms.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                houseCode={room.houseCode}
                houseName={room.houseName}
              />
            ))}
            <Link
              to="/rooms"
              className="group flex flex-col justify-center gap-3 rounded-2xl border border-dashed border-sage-300 bg-sage-50/60 hover:bg-sage-50 hover:border-sage-400 p-8 min-h-[220px] transition-colors"
            >
              <span className="font-display text-2xl font-extrabold text-sage-800 leading-tight">
                See all {allRooms.length} rooms
              </span>
              <span className="text-sm text-charcoal-600 font-light leading-relaxed">
                Taken rooms are listed too. Message us and we will tell you when one opens up.
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-600">
                Browse rooms
                <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-cream-200">
            <p className="text-charcoal-600 font-medium">Every room is taken right now.</p>
            <p className="text-sm text-charcoal-500 mt-1">Message us and we will tell you when one opens up.</p>
            <a
              href="https://wa.me/601121216740"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center mt-4 min-h-[44px] px-5 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-sm font-semibold transition-colors"
            >
              Ask on WhatsApp
            </a>
          </div>
        )}
      </section>

      {/* 3. HOUSES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-sage-800 tracking-tight">
            Our {houses.length} houses
          </h2>
          <p className="text-sm sm:text-base text-charcoal-500 font-light mt-2 max-w-xl">
            Each room comes with the whole house: kitchen, living room and shared areas, all photographed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {houses.map((house) => (
            <HouseCard key={house.id} house={house} />
          ))}
        </div>
      </section>

      {/* 4. WHAT YOU GET: one band, not four cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-sage-800 tracking-tight mb-8">
          What you get with every room
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-sage-200 divide-y sm:divide-y-0 lg:divide-x divide-sage-200">
          {TRUST.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="py-6 lg:py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0">
              <div className="flex items-center gap-2.5 mb-2">
                <Icon aria-hidden="true" className="w-5 h-5 text-sage-500 flex-shrink-0" />
                <h3 className="text-base font-semibold text-sage-800">{title}</h3>
              </div>
              <p className="text-sm text-charcoal-600 font-light leading-relaxed">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. WHATSAPP CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sage-800 rounded-3xl py-12 px-6 sm:px-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Sedia untuk menempah bilik pilihan anda?
            </h2>
            <p className="mt-3 text-base text-sage-200 font-light">
              Sembang terus dengan admin kami di WhatsApp. Pantas dan telus.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="https://wa.me/601121216740"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm px-6 rounded-xl transition-colors"
            >
              <MessageCircle aria-hidden="true" className="w-4 h-4" />
              Hubungi kami
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center min-h-[48px] border border-white/30 hover:border-white/60 text-white text-sm font-medium px-6 rounded-xl transition-colors"
            >
              Hantar pertanyaan
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
