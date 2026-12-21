import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { Reveal, EDITORIAL_EASE } from '../components/Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-32 bg-[#080808] border-t border-[#1E1E1E]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#71717A] mb-5">
                FAQ
              </p>
              <h2
                className="font-display font-semibold tracking-[-0.032em] leading-[1.06] text-white"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)' }}
              >
                Common questions.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Straightforward answers about how we scope, build and deliver custom software
                projects.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 border-t border-[#262626] divide-y divide-[#262626]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <h3 className="font-display text-lg sm:text-xl font-medium text-[#E4E4E7] group-hover:text-white transition-colors">
                      {item.question}
                    </h3>
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 border shrink-0 transition-colors ${
                        isOpen
                          ? 'border-white text-white'
                          : 'border-[#262626] text-[#71717A] group-hover:border-[#52525B] group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pr-8 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
