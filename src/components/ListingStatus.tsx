import { RefreshCw } from 'lucide-react'

interface ListingStatusProps {
  status: 'loading' | 'error'
  savedOnly: boolean
  onRetry: () => void
}

export default function ListingStatus({ status, savedOnly, onRetry }: ListingStatusProps) {
  return (
    <section className="mt-6 md:mt-8" aria-labelledby="listings-heading">
      <h2 id="listings-heading" tabIndex={-1} className="mb-4 scroll-mt-52 text-xl font-semibold md:scroll-mt-4 md:text-2xl">
        {savedOnly ? 'Saved listings' : 'Discover listings'}
      </h2>
      {status === 'error' ? (
        <div className="rounded-2xl border border-primary/15 bg-surface px-4 py-8 text-center">
          <p role="alert" className="font-medium">We couldn’t load the listings.</p>
          <button
            type="button"
            onClick={onRetry}
            className="mx-auto mt-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 font-medium text-white motion-safe:transition hover:bg-primary/90 motion-safe:active:scale-95"
          >
            <RefreshCw size={17} />
            Try again
          </button>
        </div>
      ) : (
        <div role="status">
          <span className="sr-only">Loading listings…</span>
          <div aria-hidden="true" className="grid grid-cols-2 gap-3 motion-safe:animate-pulse md:gap-4">
            {[1, 2, 3, 4].map(id => (
              <div key={id} className="overflow-hidden rounded-xl border border-gray-200 bg-surface">
                <div className="aspect-square bg-accent/60 md:aspect-8/5" />
                <div className="space-y-3 p-3 md:p-5">
                  <div className="h-4 w-3/4 rounded bg-accent" />
                  <div className="h-5 w-1/2 rounded bg-accent" />
                  <div className="h-3 w-4/5 rounded bg-accent/60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
