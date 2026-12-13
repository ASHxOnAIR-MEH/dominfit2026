import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { CinematicExperience } from './components/cinematic/CinematicExperience'
import { ExpertPanelPage } from './pages/public/ExpertPanelPage'
import { ProgrammesPage } from './pages/public/ProgrammesPage'
import { BookDemoPage } from './pages/public/BookDemoPage'
import { LoginPage } from './pages/public/LoginPage'
import { AdminOS } from './pages/os/AdminOS'
import { CoachOS } from './pages/os/CoachOS'
import { DomainerOS } from './pages/os/DomainerOS'
import { ResearchOS } from './pages/os/ResearchOS'

function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 bg-white/85 backdrop-blur-md border-b border-[#E8E1E3]">
      <Link to="/" className="text-xl font-bold tracking-tight text-[#800020]">
        domainfit
      </Link>
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#171717]">
        <Link to="/expert-panel" className="hover:text-[#800020]">Expert Panel</Link>
        <Link to="/programmes" className="hover:text-[#800020]">Programmes</Link>
        <Link to="/login" className="hover:text-[#800020]">Domainer Login</Link>
        <Link to="/book-demo" className="rounded-full bg-[#800020] px-4 py-2 text-white hover:bg-[#B91C35]">
          Book Free Demo
        </Link>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-[#E8E1E3] bg-[#F5F3F3] px-6 py-10 text-sm text-[#626262]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-bold text-[#800020]">domainfit</span> — An initiative of Heracles Fitness
        </div>
        <div className="flex flex-wrap gap-5">
          <Link to="/about" className="hover:text-[#171717]">About Us</Link>
          <Link to="/expert-panel" className="hover:text-[#171717]">Expert Panel</Link>
          <Link to="/programmes" className="hover:text-[#171717]">Programmes</Link>
          <Link to="/contact" className="hover:text-[#171717]">Contact</Link>
          <Link to="/terms-and-conditions" className="hover:text-[#171717]">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  )
}

function PlaceholderPage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <main className="mx-auto min-h-[75svh] max-w-4xl px-6 pt-28 pb-16">
      <h1 className="text-3xl font-semibold text-[#800020]">{title}</h1>
      <p className="mt-3 text-[#626262]">{subtitle}</p>
    </main>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<CinematicExperience />} />
        <Route path="/expert-panel" element={<ExpertPanelPage />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route path="/book-demo" element={<BookDemoPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminOS />} />
        <Route path="/coach" element={<CoachOS />} />
        <Route path="/domainer" element={<DomainerOS />} />
        <Route path="/research" element={<ResearchOS />} />
        <Route path="/about" element={<PlaceholderPage title="About Us" subtitle="An initiative of Heracles Fitness." />} />
        <Route path="/contact" element={<PlaceholderPage title="Contact" subtitle="Dr. Ragesh S: +91 79944 36622" />} />
        <Route path="/terms-and-conditions" element={<PlaceholderPage title="Terms and Conditions" subtitle="Draft legal structure — pending approved legal text." />} />
        <Route path="*" element={<PlaceholderPage title="Page Not Found" subtitle="Return to Domainfit home." />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
export default App
