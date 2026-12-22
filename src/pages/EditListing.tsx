import { Link, useParams } from 'react-router'
import ListingForm, { type ListingFormProps } from '../components/ListingForm'
import type { Listing } from '../data/listings'

interface EditListingProps extends Omit<ListingFormProps, 'listing'> {
  mine: Listing[]
}

export default function EditListing({ mine, ...props }: EditListingProps) {
  const { id } = useParams()
  const listing = mine.find(item => String(item.id) === id)

  if (!listing) {
    return (
      <section className="py-8 text-center">
        <h1 className="text-2xl font-semibold">Listing unavailable for editing</h1>
        <p className="mt-2 text-muted">You can only edit your own listings.</p>
        <Link to="/" className="mt-4 inline-block text-primary underline">Browse listings</Link>
      </section>
    )
  }

  return <ListingForm key={listing.id} listing={listing} {...props} />
}
