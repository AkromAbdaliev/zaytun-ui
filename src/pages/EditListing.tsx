import { Link, useParams } from 'react-router'
import ListingForm from '../components/ListingForm'
import type { Listing, NewListing } from '../data/listings'

interface EditListingProps {
  localListings: Listing[]
  districts: string[]
  onUpdate: (id: number, input: NewListing) => number
}

export default function EditListing({ localListings, districts, onUpdate }: EditListingProps) {
  const { id } = useParams()
  const listing = localListings.find(item => String(item.id) === id)

  if (!listing) {
    return (
      <section className="py-8 text-center">
        <h1 className="text-2xl font-semibold">Listing unavailable for editing</h1>
        <p className="mt-2 text-muted">You can only edit listings saved in this browser.</p>
        <Link to="/" className="mt-4 inline-block text-primary underline">Browse listings</Link>
      </section>
    )
  }

  return (
    <ListingForm
      key={listing.id}
      listing={listing}
      districts={districts}
      onSave={input => onUpdate(listing.id, input)}
    />
  )
}
