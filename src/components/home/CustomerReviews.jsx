/**
 * CustomerReviews – testimonial section on the home page
 */
import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Sarah M.',
    text: 'The quality of ELVORA products is outstanding. My summer wardrobe has never looked better!',
    rating: 5,
  },
  {
    name: 'James K.',
    text: 'Fast shipping and beautiful packaging. The winter hoodie is incredibly warm and stylish.',
    rating: 5,
  },
  {
    name: 'Emily R.',
    text: 'Love the minimalist aesthetic. Every piece feels premium and well-crafted.',
    rating: 4,
  },
]

export default function CustomerReviews() {
  return (
    <section className="py-16 bg-warm dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2 font-medium">
            Testimonials
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-brand dark:text-white">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-neutral-100 dark:border-neutral-700"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className={j < review.rating ? 'text-accent fill-accent' : 'text-neutral-200'}
                  />
                ))}
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
                "{review.text}"
              </p>
              <p className="text-sm font-medium text-brand dark:text-white">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
