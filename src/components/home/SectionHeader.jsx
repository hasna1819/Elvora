/**
 * SectionHeader – reusable heading for home page sections
 */
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function SectionHeader({ title, subtitle, linkTo, linkText = 'View All' }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        {subtitle && (
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2 font-medium">
            {subtitle}
          </p>
        )}
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-brand dark:text-white">
          {title}
        </h2>
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="hidden sm:inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-accent transition-colors"
        >
          {linkText} <ArrowRight size={14} />
        </Link>
      )}
    </div>
  )
}
