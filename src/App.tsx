import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { RootLayout } from '@/components/layout/RootLayout'
import { HudProvider } from '@/hooks/useHud'
import { ThemeProvider } from '@/hooks/useTheme'
import { About } from '@/pages/About'
import { Achievements } from '@/pages/Achievements'
import { Games } from '@/pages/Games'
import { Home } from '@/pages/Home'
import { Logs } from '@/pages/Logs'
import { NotFound } from '@/pages/NotFound'
import { ProjectDetail } from '@/pages/ProjectDetail'
import { Projects } from '@/pages/Projects'

export function App() {
  return (
    <ThemeProvider>
      <HudProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<RootLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/logs" element={<Logs />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/games" element={<Games />} />
              <Route path="/about" element={<About />} />
              {/* old section links */}
              <Route path="/experience" element={<Navigate to="/logs" replace />} />
              <Route path="/skills" element={<Navigate to="/achievements" replace />} />
              <Route path="/contact" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </HudProvider>
    </ThemeProvider>
  )
}
