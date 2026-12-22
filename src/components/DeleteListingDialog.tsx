import { useId, useRef, useState } from 'react'
import { Trash2 } from 'lucide-react'
import type { Listing } from '../data/listings'

interface DeleteListingDialogProps {
  listing: Listing
  onDelete: (id: number) => Promise<void>
}

export default function DeleteListingDialog({ listing, onDelete }: DeleteListingDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [failed, setFailed] = useState(false)
  const [pending, setPending] = useState(false)
  const titleId = useId()
  const descriptionId = useId()

  async function confirmDelete() {
    if (pending) return
    setPending(true)
    try {
      await onDelete(listing.id)
    } catch {
      setPending(false)
      setFailed(true)
      return
    }
    dialog.current?.close()
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Delete listing: ${listing.title}`}
        aria-haspopup="dialog"
        onClick={() => {
          setFailed(false)
          dialog.current?.showModal()
        }}
        className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl font-medium text-red-700 motion-safe:transition hover:bg-red-50 motion-safe:active:scale-[0.98]"
      >
        <Trash2 size={18} />
        Delete listing
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="market-dialog fixed inset-0 m-auto max-h-[calc(100dvh-3rem)] w-[calc(100%-2rem)] max-w-md overscroll-contain rounded-2xl bg-surface text-heading shadow-xl backdrop:bg-heading/40"
      >
        <div className="p-5 md:p-6">
          <h2 id={titleId} className="text-xl font-semibold">Delete listing?</h2>
          <p id={descriptionId} className="mt-2 wrap-anywhere text-sm leading-6">
            “{listing.title}” and its conversations will be permanently deleted. This can’t be undone.
          </p>
          {failed && (
            <p role="alert" className="mt-3 text-sm text-red-700">
              Couldn’t delete this listing. Refresh the page and try again.
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-12 flex-1 cursor-pointer rounded-xl border border-primary/30 px-4 font-medium text-primary motion-safe:transition hover:bg-accent motion-safe:active:scale-95"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={confirmDelete}
              className="min-h-12 flex-1 cursor-pointer rounded-xl bg-red-700 px-4 font-medium text-white motion-safe:transition hover:bg-red-800 motion-safe:active:scale-95"
            >
              {pending ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
