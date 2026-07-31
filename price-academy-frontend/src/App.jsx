import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import ServicesSections from './components/ServicesSection'
import DersNumuneleri from './components/DersNumuneleri'
import DersIzahVideolari from './components/DersIzahVideolari'
import FAQ from './components/FAQ'
import TeacherCards from './components/TeacherCards'
import StrongTeamSection from './components/StrongTeamSection'
import PlayAndLearnSection from './components/PlayAndLearnSection'
import CourseSchedule from './components/CourseSchedule'
import QuizzesSection from './components/QuizzesSection'
import LocationSection from './components/LocationSection'
import Footer from './components/Footer'
import LessonSamplesPage from './pages/LessonSamplesPage'
import LessonExplanationsPage from './pages/LessonExplanationsPage'
import EntertainmentPage from './pages/EntertainmentPage'
import QuizzesPage from './pages/QuizzesPage'
import TeachersPage from './pages/TeachersPage'
import ResultsPage from './pages/ResultsPage'
import StudentSuccessDetailPage from './pages/StudentSuccessDetailPage'
import { LessonSchedulePage } from './pages/PlaceholderPages'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminSamplesPage from './pages/admin/AdminSamplesPage'
import AdminLessonVideosPage from './pages/admin/AdminLessonVideosPage'
import AdminEntertainmentsPage from './pages/admin/AdminEntertainmentsPage'
import AdminQuizzesPage from './pages/admin/AdminQuizzesPage'
import AdminTeachersPage from './pages/admin/AdminTeachersPage'
import AdminResultsPage from './pages/admin/AdminResultsPage'
import AdminLayout from './components/admin/AdminLayout'
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute'

const HomePage = () => {
  const location = useLocation()

  useEffect(() => {
    const sectionId = location.state?.scrollTo || location.hash.slice(1)

    if (!sectionId && !location.state?.scrollToTop) return undefined

    const animationFrame = requestAnimationFrame(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }

      if (location.state?.scrollTo || location.state?.scrollToTop) {
        const historyState = window.history.state

        window.history.replaceState(
          historyState && typeof historyState === 'object'
            ? { ...historyState, usr: null }
            : historyState,
          document.title,
        )
      }
    })

    return () => cancelAnimationFrame(animationFrame)
  }, [location.hash, location.state])

  return (
    <>
      <Hero />
      <ServicesSections />
      <DersNumuneleri />
      <DersIzahVideolari />
      <FAQ />
      <TeacherCards />
      <StrongTeamSection />
      <PlayAndLearnSection />
      <CourseSchedule />
      <QuizzesSection />
      <LocationSection />
      <Footer />
    </>
  )
}

const PublicLayout = () => (
  <>
    <Header />
    <Outlet />
  </>
)

function App() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] font-['Poppins',_sans-serif]">
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/lesson-samples" element={<LessonSamplesPage />} />
          <Route path="/samples" element={<LessonSamplesPage />} />
          <Route path="/lesson-explanations" element={<LessonExplanationsPage />} />
          <Route path="/lesson-videos" element={<LessonExplanationsPage />} />
          <Route path="/lesson-schedule" element={<LessonSchedulePage />} />
          <Route path="/entertainment" element={<EntertainmentPage />} />
          <Route path="/quizzes" element={<QuizzesPage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/results/:id" element={<StudentSuccessDetailPage />} />
        </Route>

        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route element={<ProtectedAdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/samples" element={<AdminSamplesPage />} />
            <Route path="/admin/lesson-videos" element={<AdminLessonVideosPage />} />
            <Route path="/admin/teachers" element={<AdminTeachersPage />} />
            <Route path="/admin/entertainments" element={<AdminEntertainmentsPage />} />
            <Route path="/admin/quizzes" element={<AdminQuizzesPage />} />
            <Route path="/admin/results" element={<AdminResultsPage />} />
          </Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
