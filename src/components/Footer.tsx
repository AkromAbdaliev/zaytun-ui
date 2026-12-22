import { useState } from 'react'

const topics = [
  { title: 'About', text: 'Zaytun is a marketplace demo for discovering new and pre-loved items around Tashkent.' },
  { title: 'Help', text: 'Select the heart on a listing to save it. Select it again to remove it from your favourites.' },
  { title: 'Privacy', text: 'This demo saves your profile, listings, photos, demo chats, notification read status and favourite listing IDs in this browser when storage is available. Clear site data to remove them.' },
  { title: 'Terms', text: 'The listings and prices are examples. Items shown here are unavailable for purchase.' },
]

export default function Footer() {
  const [openTopic, setOpenTopic] = useState<string | null>(null)

  return (
    <footer className="border-t border-gray-200 bg-surface px-4 py-6 text-center text-sm">
      <div className="flex flex-wrap justify-center gap-x-5 md:gap-x-8">
        {topics.map(({ title }) => (
          <button
            key={title}
            type="button"
            aria-expanded={openTopic === title}
            aria-controls={title}
            onClick={() => setOpenTopic(openTopic === title ? null : title)}
            className="min-h-11 cursor-pointer font-medium text-primary underline-offset-4 hover:underline aria-expanded:underline"
          >
            {title}
          </button>
        ))}
      </div>

      {topics.map(({ title, text }) => (
        <p key={title} id={title} hidden={openTopic !== title} className="mx-auto max-w-md py-3 leading-relaxed">
          {text}
        </p>
      ))}

      <p className="mt-2 text-muted">© Zaytun {new Date().getFullYear()}</p>
    </footer>
  )
}
