import Header from './components/Header'
import BasesLayout from './components/layouts/BasesLayout'
import SessionLayout from './components/layouts/SessionLayout'
import CardsLayout from './components/layouts/CardsLayout'
import { config } from './config'

const layouts = {
  bases: BasesLayout,
  session: SessionLayout,
  cards: CardsLayout,
}

export default function App() {
  const Layout = layouts[config.layout] ?? BasesLayout

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Layout />
        <footer className="mt-8 text-center text-xs text-gray-400 pb-6">
          {config.troop} {config.section} · {config.activityName}
        </footer>
      </main>
    </div>
  )
}
