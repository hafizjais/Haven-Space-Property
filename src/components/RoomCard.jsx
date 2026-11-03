import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronLeft, ChevronRight } from 'lucide-react';
import AvailabilityBadge from './AvailabilityBadge';
import WhatsAppButton from './WhatsAppButton';

/**
 * RoomCard displays single room details in catalog grid format.
 * @param {Object} props
 * @param {Object} props.room - Room data object
 * @param {string} props.houseCode - Parent house code (e.g., "HS 1")
 * @param {string} props.houseName - Parent house name
 */
export default function RoomCard({ room, houseCode, houseName }) {
  const [imgIndex, setImgIndex] = useState(0);

  const images = room.images && room.images.length > 0 
    ? room.images 
    : ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80'];

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-cream-200/80 hover:border-terracotta-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Image Area */}
      <Link 
        to={`/rooms/${room.id}`} 
        className="relative aspect-[4/3] w-full overflow-hidden bg-cream-200 block"
      >
        <img
          src={images[imgIndex]}
          alt={`${room.type} - ${room.roomNo}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Availability Badge */}
        <div className="absolute top-3 left-3 z-10">
          <AvailabilityBadge status={room.availability} />
        </div>
        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 right-3 bg-sage-500 text-white font-medium text-sm px-3 py-1.5 rounded-lg shadow-md">
          RM {room.price}/mo
          {room.bedOnly && (
            <span className="block text-[10px] font-normal opacity-90 leading-tight">1 bed available</span>
          )}
          {room.pricePerPerson && (
            <span className="block text-[10px] font-normal opacity-90 leading-tight">RM {room.pricePerPerson}/person</span>
          )}
        </div>
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-charcoal border border-cream-200/50 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:outline-none z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-charcoal border border-cream-200/50 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:outline-none z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            
            {/* Dot Indicators */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex space-x-1 z-10 bg-black/20 px-2 py-1 rounded-full backdrop-blur-[2px]">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    imgIndex === idx ? 'bg-white scale-110' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </Link>

      {/* Content Area */}
      <div className="p-5 flex-grow flex flex-col">
        {/* House info */}
        <div className="flex items-center space-x-1.5 text-xs text-sage-600 mb-2 font-medium">
          <Home className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{houseCode} - {houseName}</span>
        </div>

        {/* Room Title */}
        <h3 className="text-lg font-semibold text-charcoal mb-2 leading-snug">
          {room.roomNo} <span className="text-sm font-normal text-charcoal-400">({room.type})</span>
        </h3>

        {/* Action Row */}
        <div className="mt-auto pt-3 border-t border-cream-200/60 grid grid-cols-2 gap-2.5">
          <Link
            to={`/rooms/${room.id}`}
            className="inline-flex items-center justify-center border border-sage-500 text-sage-600 hover:bg-sage-50 text-xs font-semibold py-2.5 px-3 rounded-lg active:scale-98 transition-all"
          >
            View Details
          </Link>
          <WhatsAppButton
            roomType={room.type}
            houseCode={houseCode}
            houseName={houseName}
            price={room.price}
            label="Whatsapp"
            className="text-xs py-2.5 px-3"
          />
        </div>
      </div>
    </div>
  );
}
