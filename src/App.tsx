import { StoreProvider } from './store/StoreProvider'
import { Sidebar } from './components/Sidebar/Sidebar'
import { Header } from './components/Header/Header'
import { Embeds } from './components/Embeds/Embeds'
import './App.css'
import { Footer } from './components/Footer/Footer'

function App() {
  return (
    <StoreProvider>
      <div className="app">
        <Header />
        <main>
          <Embeds />
          <Sidebar />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  )
}

export default App
