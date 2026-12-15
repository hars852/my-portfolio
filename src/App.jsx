import { Component } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ThemeProvider } from './context/ThemeContext'
import WorldExperience from './components/world/WorldExperience'
import Resume from './pages/Resume'
import HireMe from './pages/HireMe'
import './styles/world.css'

class WorldErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="utility-standalone-shell" style={{ color: '#e2e8f0' }}>
          <h2>Unable to load this view</h2>
          <p style={{ color: '#94a3b8', margin: '8px 0 18px' }}>{this.state.message}</p>
          <a href="/" className="hud-pill-btn">Return to Portfolio Home</a>
        </div>
      )
    }
    return this.props.children
  }
}

function StandaloneUtilityShell({ children }) {
  return (
    <div className="utility-standalone-shell">
      <div className="utility-topbar">
        <Link to="/" className="hud-pill-btn">
          <ArrowLeft size={15} />
          <span>Back to 3D Portfolio World</span>
        </Link>
      </div>
      <div className="utility-inner">{children}</div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <WorldErrorBoundary>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<WorldExperience />} />
            <Route path="/about" element={<WorldExperience />} />
            <Route path="/education" element={<WorldExperience />} />
            <Route path="/certifications" element={<WorldExperience />} />
            <Route path="/projects" element={<WorldExperience />} />
            <Route path="/experience" element={<WorldExperience />} />
            <Route path="/skills" element={<WorldExperience />} />
            <Route path="/contact" element={<WorldExperience />} />

            <Route
              path="/resume"
              element={
                <StandaloneUtilityShell>
                  <Resume />
                </StandaloneUtilityShell>
              }
            />
            <Route
              path="/hire-me"
              element={
                <StandaloneUtilityShell>
                  <HireMe />
                </StandaloneUtilityShell>
              }
            />
            <Route
              path="/hire"
              element={
                <StandaloneUtilityShell>
                  <HireMe />
                </StandaloneUtilityShell>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </WorldErrorBoundary>
    </ThemeProvider>
  )
}
