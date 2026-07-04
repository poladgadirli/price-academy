import { Route, Routes } from 'react-router-dom'
import RootLayout from '../components/layout/RootLayout.jsx'
import ContactPage from '../pages/ContactPage.jsx'
import HomePage from '../pages/HomePage.jsx'
import LessonSamplesPage from '../pages/LessonSamplesPage.jsx'
import ProgramsPage from '../pages/ProgramsPage.jsx'
import TeachersPage from '../pages/TeachersPage.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/lesson-samples" element={<LessonSamplesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
