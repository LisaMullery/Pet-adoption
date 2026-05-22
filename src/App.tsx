import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FilterOption } from './types';
import { pets } from './data';
import { PetCard } from './components/PetCard';
import { Footer } from './components/Footer';
import { AdoptionFormModal } from './components/AdoptionFormModal';
import { Heart, Sparkles, Dog, Cat } from 'lucide-react';

export default function App() {
  const [filter, setFilter] = useState<FilterOption>('全部');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [adoptedPet, setAdoptedPet] = useState('');

  const filteredPets = pets.filter(
    (pet) => filter === '全部' || pet.species === filter
  );

  const handleAdopt = (petName: string) => {
    setAdoptedPet(petName);
    setIsModalOpen(true);
  };

  const getFilterIcon = (f: FilterOption) => {
    switch (f) {
      case '全部': return <Sparkles className="w-4 h-4" />;
      case '狗': return <Dog className="w-4 h-4" />;
      case '猫': return <Cat className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-orange-200 selection:text-orange-900">
      
      {/* Adoption Form Modal */}
      <AdoptionFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        petName={adoptedPet}
      />

      {/* Hero Header */}
      <header className="pt-24 pb-16 px-6 relative overflow-hidden flex-shrink-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 -z-10" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-rose-50/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 -z-10" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-20 h-20 bg-gradient-to-br from-orange-400 to-rose-400 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-lg rotate-12"
          >
            <Heart className="w-10 h-10 text-white fill-white -rotate-12" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-6xl font-bold text-gray-800 tracking-tight mb-6 leading-tight md:leading-tight"
          >
            遇见你的<br className="sm:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-400 inline-block pb-2 px-2">毛茸茸灵魂伴侣</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-12"
          >
            这些可爱的小生命正在等待一个充满爱的家。请浏览下方的信息，也许你未来的家人就在这里等着你。
          </motion.p>

          {/* Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-3 p-2 bg-white/50 backdrop-blur-sm border border-white rounded-full shadow-sm w-max mx-auto"
          >
            {(['全部', '狗', '猫'] as FilterOption[]).map((f) => {
              const isSelected = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`
                    relative px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer
                    ${isSelected ? 'text-white' : 'text-gray-500 hover:text-gray-800'}
                  `}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-orange-400 rounded-full shadow-sm"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {getFilterIcon(f)}
                    {f}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-6 md:px-12 w-full pb-16">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPets.map((pet) => (
              <PetCard 
                key={pet.id} 
                pet={pet} 
                onAdopt={handleAdopt} 
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPets.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-gray-500"
          >
            目前没有找到相关的毛孩子哦~
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
