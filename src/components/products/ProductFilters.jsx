/**
 * ProductFilters – sidebar filters for shop page
 * Filter by season, category, and sort order
 */
import { SUMMER_CATEGORIES, WINTER_CATEGORIES, SORT_OPTIONS } from '../../constants/categories'

export default function ProductFilters({ filters, setFilters }) {
  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const categories =
    filters.season === 'summer'
      ? SUMMER_CATEGORIES
      : filters.season === 'winter'
      ? WINTER_CATEGORIES
      : [...SUMMER_CATEGORIES, ...WINTER_CATEGORIES]

  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-neutral-500 mb-2">
          Search
        </label>
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      </div>

      {/* Season filter */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-neutral-500 mb-2">
          Season
        </label>
        <div className="flex flex-wrap gap-2">
          {['all', 'summer', 'winter'].map((season) => (
            <button
              key={season}
              onClick={() => handleChange('season', season === 'all' ? '' : season)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors capitalize ${
                (season === 'all' && !filters.season) || filters.season === season
                  ? 'bg-brand text-white border-brand'
                  : 'border-neutral-200 dark:border-neutral-700 hover:border-accent'
              }`}
            >
              {season}
            </button>
          ))}
        </div>
      </div>

      {/* Category filter */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-neutral-500 mb-2">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => handleChange('category', e.target.value)}
          className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent/30"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-neutral-500 mb-2">
          Sort By
        </label>
        <select
          value={filters.sort}
          onChange={(e) => handleChange('sort', e.target.value)}
          className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent/30"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
