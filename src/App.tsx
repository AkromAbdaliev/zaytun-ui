import CategoryGrid from './components/CategoryGrid'
import Header from './components/Header'
import ListingCard from './components/ListingCard'
import SearchSection from './components/SearchSection'

function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-4 md:px-6 md:py-8">
        <SearchSection />
        <CategoryGrid />
        <section className="mt-6 md:mt-8">
          <h2 className="mb-4 text-xl font-semibold md:text-2xl">Discover listings</h2>
          <div className="md:grid md:grid-cols-2 md:gap-4">
            <ListingCard
              title="iPhone 15 Pro"
              price={8500000}
              location="Chilonzor"
              imageUrl="/listings/iphone-15-pro.jpg"
            />
          </div>
        </section>
      </main>
    </>
  )
}

export default App
