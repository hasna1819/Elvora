/**
 * CollectionBanner – promotional section for Summer or Winter collections
 */
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CollectionBanner({ season }) {
  const isSummer = season === 'summer'

  const config = {
    summer: {
      title: 'Summer Collection',
      subtitle: 'Light fabrics, bold colors, endless sunshine',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
      link: '/summer',
      accent: 'text-summer',
    },
    winter: {
      title: 'Winter Collection',
      subtitle: 'Warm layers, cozy textures, cold-weather comfort',
      image: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1200&q=80',
      link: '/winter',
      accent: 'text-winter',
    },
  }

  const c = config[season]

  return (
    <section className="relative h-[400px] rounded-2xl overflow-hidden group">
      <img
        src={c.image}
        alt={c.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 p-8">
        <p className={`text-sm uppercase tracking-[0.2em] mb-2 font-medium ${c.accent}`}>
          {season}
        </p>
        <h2 className="font-display text-3xl font-semibold text-white mb-2">{c.title}</h2>
        <p className="text-neutral-300 text-sm mb-4 max-w-md">{c.subtitle}</p>
        <Link
          to={c.link}
          className="inline-flex items-center gap-2 text-white text-sm font-medium hover:text-accent transition-colors"
        >
          Explore <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
