import { StoreProvider } from './store/StoreProvider'
import { Sidebar } from './components/Sidebar/Sidebar'
import { Header } from './components/Header/Header'
import { Embeds } from './components/Embeds/Embeds'
import './App.css'

function App() {
  return (
    <StoreProvider>
      <div className="app">
        <Header />
        <Embeds />
        <Sidebar />
      </div>
    </StoreProvider>
  )
}

export default App
