import { useLayoutEffect, useRef, useState } from 'react'
import { createPath, Link, Navigate, Outlet, Route, Routes, useLocation, useMatch, useNavigationType } from 'react-router'
import { useAuth } from './context/AuthContext'
import CategoryGrid from './components/CategoryGrid'
import Footer from './components/Footer'
import Header from './components/Header'
import type { PriceRange, SortOrder } from './components/ListingControls'
import ListingGrid from './components/ListingGrid'
import ListingStatus from './components/ListingStatus'
import MobileNav from './components/MobileNav'
import MyListings from './components/MyListings'
import SearchSection from './components/SearchSection'
import { tashkentDistricts } from './data/categories'
import { useConversations } from './hooks/useConversations'
import { useNotifications } from './hooks/useNotifications'
import { useFavourites } from './hooks/useFavourites'
import { useListings } from './hooks/useListings'
import ListingForm from './components/ListingForm'
import EditListing from './pages/EditListing'
import ListingDetails from './pages/ListingDetails'
import Messages from './pages/Messages'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import AuthPage from './pages/AuthPage'

function MessagePage({ title, message }: { title: string; message: string }) {
  return (
    <section className="py-8 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-muted">{message}</p>
      <Link className="mt-4 inline-block text-primary underline" to="/">Back to home</Link>
    </section>
  )
}

function RequireSession() {
  const { user } = useAuth()
  const location = useLocation()

  return user
    ? <Outlet />
    : <Navigate to="/login" replace state={{ returnTo: createPath(location) }} />
}

function App() {
  const { user } = useAuth()
  const { state, mine, retry, save, savePhoto, deleteListing } = useListings()
  const listings = state.status === 'ready' ? state.listings : []
  const conversations = useConversations()
  const unreadMessages = conversations.threads.reduce((total, thread) => total + thread.unread_count, 0)
  const inbox = useNotifications(listings, mine, conversations)
  const districts = [...new Set([...tashkentDistricts, ...listings.map(item => item.location).filter(Boolean)])].sort()
  const home = useMatch('/')
  const location = useLocation()
  const favourites = useFavourites()
  const navigationType = useNavigationType()
  const main = useRef<HTMLElement>(null)
  const search = useRef<HTMLDivElement>(null)
  const previousPath = useRef(location.pathname)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [district, setDistrict] = useState('')
  const [price, setPrice] = useState<PriceRange>({})
  const [sort, setSort] = useState<SortOrder>('default')
  const searchTerm = query.trim().toLowerCase()
  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [location, navigationType])

  useLayoutEffect(() => {
    if (previousPath.current === location.pathname) return
    previousPath.current = location.pathname
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animations = [main.current, search.current].map(element => element?.animate(
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    ))
    return () => animations.forEach(animation => animation?.cancel())
  }, [location.pathname])

  async function handleDelete(id: number) {
    await deleteListing(id)
    favourites.forget(id)
    conversations.refresh()
  }

  function renderListings(savedOnly: boolean) {
    if (savedOnly && favourites.loading) {
      return favourites.error ? null : <ListingStatus status="loading" savedOnly onRetry={favourites.retry} />
    }
    return state.status === 'ready' ? (
      <ListingGrid
        listings={listings.filter(item => item.active)}
        key={`${category}:${district}:${searchTerm}`}
        district={district}
        sort={sort}
        onSortChange={setSort}
        price={price}
        onPriceChange={setPrice}
        category={category}
        searchTerm={searchTerm}
        savedOnly={savedOnly}
        favourites={favourites}
      />
    ) : (
      <ListingStatus status={state.status} savedOnly={savedOnly} onRetry={retry} />
    )
  }

  return (
    <div className="pb-[calc(4rem+1px+env(safe-area-inset-bottom))] md:pb-0">
      <div className="max-md:sticky max-md:top-0 max-md:z-30 max-md:bg-background">
        <Header unreadMessages={unreadMessages} unreadCount={user ? inbox.unreadCount : 0} />
        {home && (
          <div ref={search} className="mx-auto max-w-7xl px-4 pt-4 md:px-6 md:pt-8">
            <SearchSection
              districts={districts}
              query={query}
              onQueryChange={setQuery}
              district={district}
              onDistrictChange={setDistrict}
            />
          </div>
        )}
      </div>
      <main ref={main} className={`mx-auto flow-root min-h-[65dvh] max-w-7xl px-4 pb-4 md:px-6 md:pb-8 ${home ? "" : "pt-4 md:pt-8"}`}>
        {home && state.status === 'ready' && <CategoryGrid categories={state.categories} selected={category} onSelect={setCategory} />}
        {favourites.error && (
          <div role="alert" className="my-3 flex items-center gap-3 text-sm text-red-700">
            {favourites.error}
            <button type="button" onClick={favourites.retry} className="min-h-11 cursor-pointer underline">
              Reload favourites
            </button>
          </div>
        )}
        <Routes>
          <Route path="/" element={renderListings(false)} />
          <Route path="/login" element={<AuthPage key="login" mode="login" />} />
          <Route path="/register" element={<AuthPage key="register" mode="register" />} />
          <Route
            path="/listing/:id"
            element={state.status === 'ready' ? (
              <ListingDetails
                onDelete={handleDelete}
                listings={state.listings}
                favourites={favourites}
              />
            ) : (
              <ListingStatus status={state.status} savedOnly={false} onRetry={retry} />
            )}
          />
          <Route
            path="/profile"
            element={
              <>
                <Profile districts={districts} savedCount={favourites.loading ? undefined : favourites.ids.size} />
                {user && state.status !== 'ready' && <ListingStatus status={state.status} savedOnly={false} onRetry={retry} />}
                {user && state.status === 'ready' && (
                  <MyListings
                    listings={mine}
                    favourites={favourites}
                    onDelete={handleDelete}
                  />
                )}
              </>
            }
          />
          <Route element={<RequireSession />}>
            <Route path="/saved" element={renderListings(true)} />
            <Route
              path="/sell"
              element={state.status === 'ready' ? (
                <ListingForm districts={districts} categories={state.categories} onSave={save} onPhoto={savePhoto} />
              ) : (
                <ListingStatus status={state.status} savedOnly={false} onRetry={retry} />
              )}
            />
            <Route
              path="/listing/:id/edit"
              element={state.status === 'ready' ? (
                <EditListing mine={mine} districts={districts} categories={state.categories} onSave={save} onPhoto={savePhoto} />
              ) : (
                <ListingStatus status={state.status} savedOnly={false} onRetry={retry} />
              )}
            />
            <Route
              path="/messages/:id?/:peer?"
              element={state.status === 'ready' ? (
                <Messages listings={listings} conversations={conversations} />
              ) : state.status === 'error' ? (
                <section className="py-8 text-center">
                  <p role="alert">Couldn’t load the listings for your conversations.</p>
                  <button type="button" onClick={retry} className="mt-3 min-h-11 cursor-pointer text-primary underline">Try again</button>
                </section>
              ) : (
                <p role="status" className="py-8 text-center text-muted">Loading conversations…</p>
              )}
            />
            <Route
              path="/notifications"
              element={state.status === 'ready' ? (
                <Notifications {...inbox} />
              ) : state.status === 'error' ? (
                <section className="py-8 text-center">
                  <p role="alert">Couldn’t load notifications.</p>
                  <button type="button" onClick={retry} className="mt-3 min-h-11 cursor-pointer text-primary underline">Try again</button>
                </section>
              ) : (
                <p role="status" className="py-8 text-center text-muted">Loading notifications…</p>
              )}
            />
          </Route>
          <Route path="*" element={<MessagePage title="Page not found" message="This page doesn’t exist." />} />
        </Routes>
      </main>
      <Footer />
      <MobileNav unreadMessages={unreadMessages} />
    </div>
  )
}

export default App
