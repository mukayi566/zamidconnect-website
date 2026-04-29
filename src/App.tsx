import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import DocsPage from './pages/DocsPage'
import RegisterPage from './pages/RegisterPage'
import PlaygroundPage from './pages/PlaygroundPage'

const qc = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 60000 } } })

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#141B3D', color: '#E0E8FF', border: '1px solid rgba(0,201,177,0.3)', fontFamily: 'DM Sans' },
        success: { iconTheme: { primary: '#00C9B1', secondary: '#0A0E27' } },
      }} />
    </QueryClientProvider>
  )
}
