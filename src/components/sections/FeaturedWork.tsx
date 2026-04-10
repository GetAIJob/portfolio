import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { useTranslation } from 'react-i18next'
import { TextReveal } from '@/components/ui/TextReveal'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { featuredItems } from '@/data/portfolio-data'

const GalleryItem3D = lazy(() => import('@/components/three/GalleryItem3D').then(m => ({ default: m.GalleryItem3D })))

export function FeaturedWork() {
  const { t } = useTranslation()

  return (
    <section id="featured" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.3em] uppercase text-[#525252] mb-6"
        >
          {t('featured.label')}
        </motion.p>

        <h2 className="text-4xl md:text-6xl font-light tracking-tighter leading-[0.95] text-[#f5f5f5] mb-6">
          <TextReveal>{t('featured.title')}</TextReveal>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#a3a3a3] text-lg font-light max-w-2xl mb-20"
        >
          {t('featured.description')}
        </motion.p>

        {/* Alternating items */}
        <div className="flex flex-col gap-24">
          {featuredItems.map((item, i) => {
            const isReversed = i % 2 !== 0

            return (
              <div
                key={item.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:grid-flow-dense' : ''}`}
              >
                {/* Image column */}
                <motion.div
                  initial={{ opacity: 0, x: isReversed ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative ${isReversed ? 'lg:col-start-2' : ''}`}
                >
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      width={800}
                      height={1000}
                      className="w-full object-cover max-h-[500px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,5,5,0.5)] to-transparent" />
                  </div>
                </motion.div>

                {/* Content column */}
                <motion.div
                  initial={{ opacity: 0, x: isReversed ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col gap-6 ${isReversed ? 'lg:col-start-1 lg:row-start-1' : ''}`}
                >
                  <Badge>{item.category}</Badge>

                  <div className="flex items-start gap-8">
                    <div className="flex-1">
                      <h3 className="text-3xl md:text-5xl font-light tracking-tighter text-[#f5f5f5] leading-[0.95] mb-4">
                        {item.title}
                      </h3>
                      <p className="text-[#a3a3a3] italic text-lg mb-4">{item.subtitle}</p>
                      <p className="text-[#a3a3a3] font-light leading-relaxed mb-6">{item.description}</p>
                    </div>

                    {/* 3D shape — small, decorative */}
                    {item.object3D && (
                      <div className="hidden md:block w-24 h-24 flex-shrink-0">
                        <Canvas camera={{ position: [0, 0, 3], fov: 40 }} gl={{ alpha: true }}>
                          <Suspense fallback={null}>
                            <ambientLight intensity={0.5} />
                            <pointLight position={[3, 3, 3]} intensity={1} color="#c8a97e" />
                            <GalleryItem3D type={item.object3D} color={item.color} />
                          </Suspense>
                        </Canvas>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>

                  <div>
                    <Button variant="ghost" showArrow data-cursor="pointer">
                      View Case Study
                    </Button>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
