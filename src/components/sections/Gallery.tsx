import { useState, useMemo, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge } from '@/components/ui/Badge'
import { TextReveal } from '@/components/ui/TextReveal'
import { portfolioItems } from '@/data/portfolio-data'

const CATEGORIES = ['All', 'Architecture', 'Product Design', 'Brand Identity', 'Digital Art', 'Spatial Design', 'Installation']

export function Gallery() {
  const { t } = useTranslation()
  const [activeFilter, setActiveFilter] = useState('All')
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return portfolioItems
    return portfolioItems.filter(item => item.category === activeFilter)
  }, [activeFilter])

  return (
    <section id="gallery" ref={ref} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.3em] uppercase text-[#525252] mb-6"
        >
          {t('gallery.label')}
        </motion.p>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter leading-[0.95] text-[#f5f5f5] mb-6 max-w-3xl">
          <TextReveal>{t('gallery.title')}</TextReveal>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#a3a3a3] text-lg font-light leading-relaxed max-w-2xl mb-12"
        >
          {t('gallery.subtitle')}
        </motion.p>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`relative px-4 py-2 rounded-full text-xs tracking-wider uppercase transition-all duration-300 ${
                activeFilter === cat
                  ? 'text-[#050505] bg-[#c8a97e]'
                  : 'text-[#a3a3a3] border border-[rgba(255,255,255,0.06)] hover:text-[#f5f5f5]'
              }`}
              data-cursor="pointer"
              layout
            >
              {cat === 'All' ? t('gallery.filterAll') : cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={i % 5 === 0 ? 'md:row-span-2' : ''}
              >
                <GalleryCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-16"
        >
          <button
            className="flex items-center gap-2 text-sm tracking-widest uppercase text-[#a3a3a3] hover:text-[#f5f5f5] border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.08)] px-8 py-3 transition-all duration-300 rounded-sm"
            data-cursor="pointer"
          >
            View All Projects <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function GalleryCard({ item }: { item: typeof portfolioItems[0] }) {
  const { t } = useTranslation()
  return (
    <GlassCard className="group overflow-hidden h-full min-h-[320px]" glowColor={item.color}>
      <div className="relative h-full overflow-hidden">
        {/* Image */}
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 min-h-[320px]"
          width={800}
          height={1000}
        />

        {/* Accent dot */}
        <div
          className="absolute top-4 left-4 w-2 h-2 rounded-full"
          style={{ backgroundColor: item.color }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,5,5,0.95)] via-[rgba(5,5,5,0.3)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
          <Badge className="mb-3 w-fit">{item.category}</Badge>
          <h3 className="text-xl font-light text-[#f5f5f5] tracking-tight mb-1">{item.title}</h3>
          <p className="text-sm text-[#a3a3a3] italic mb-4">{item.subtitle}</p>
          <button
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#c8a97e] hover:gap-3 transition-all duration-200"
            data-cursor="pointer"
          >
            {t('gallery.viewProject')} <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </GlassCard>
  )
}
