import CategoryGrid from './components/CategoryGrid'
import Footer from './components/Footer'
import Header from './components/Header'
import ListingGrid from './components/ListingGrid'
import SearchSection from './components/SearchSection'

function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-4 md:px-6 md:py-8">
        <SearchSection />
        <CategoryGrid />
        <ListingGrid />
      </main>
      <Footer />
    </>
  )
}

export default App
