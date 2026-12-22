import CategoryGrid from './components/CategoryGrid'
import Header from './components/Header'
import SearchSection from './components/SearchSection'

function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-4 md:px-6 md:py-8">
        <SearchSection />
        <CategoryGrid />
      </main>
    </>
  )
}

export default App
