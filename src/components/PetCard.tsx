import { motion } from 'motion/react';
import { Pet } from '../types';
import { Heart, Info, Stethoscope, VenusAndMars, CalendarDays, PawPrint } from 'lucide-react';
import React from 'react';

interface PetCardProps {
  key?: React.Key;
  pet: Pet;
  onAdopt: (petName: string) => void;
}

export function PetCard({ pet, onAdopt }: PetCardProps) {
  const isDog = pet.species === '狗';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group relative bg-white rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-orange-50/50 flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full"
        >
          <img
            src={pet.imageUrl}
            alt={pet.name}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Badges */}
        <div className="absolute bottom-4 left-4 flex gap-2 z-10">
          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-md pb-1.5 ${
            isDog ? 'bg-amber-400/90 text-amber-900' : 'bg-teal-400/90 text-teal-900'
          }`}>
            {pet.species}
          </span>
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-gray-700 shadow-sm pb-1.5 flex items-center gap-1">
            <VenusAndMars className="w-3 h-3" />
            {pet.gender}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-heading text-2xl font-bold text-gray-800 mb-1">
              {pet.name}
            </h3>
            <p className="text-orange-600 font-medium text-sm flex items-center gap-1.5">
              <PawPrint className="w-4 h-4" />
              {pet.breed}
            </p>
          </div>
          <div className="bg-orange-50 text-orange-700 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-sm font-bold pb-2">
            <CalendarDays className="w-4 h-4" />
            {pet.age}
          </div>
        </div>

        <div className="space-y-4 flex-grow">
          <div className="bg-gray-50/80 rounded-2xl p-4 text-sm text-gray-600 leading-relaxed border border-gray-100">
            <p className="flex gap-2 items-start">
              <Info className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />
              <span>{pet.description}</span>
            </p>
          </div>

          <div className="bg-rose-50/50 rounded-2xl p-4 text-sm text-rose-700/80 leading-relaxed border border-rose-100/50">
            <p className="flex gap-2 items-start">
              <Stethoscope className="w-4 h-4 mt-0.5 text-rose-400 shrink-0" />
              <span>{pet.healthStatus}</span>
            </p>
          </div>
        </div>

        {/* Adopt Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAdopt(pet.name)}
          className="mt-6 w-full py-4 bg-orange-400 hover:bg-orange-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-colors cursor-pointer"
        >
          <Heart className="w-5 h-5 fill-current" />
          我想领养 {pet.name}
        </motion.button>
      </div>
    </motion.div>
  );
}
