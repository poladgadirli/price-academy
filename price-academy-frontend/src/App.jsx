import { Route, Routes } from 'react-router-dom'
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
import {
  LessonSchedulePage,
  QuizzesPage,
  ServicesPage,
  TeachersPage,
} from './pages/PlaceholderPages'

const HomePage = () => (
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

function App() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] font-['Poppins',_sans-serif]">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/lesson-samples" element={<LessonSamplesPage />} />
        <Route path="/lesson-explanations" element={<LessonExplanationsPage />} />
        <Route path="/lesson-schedule" element={<LessonSchedulePage />} />
        <Route path="/entertainment" element={<EntertainmentPage />} />
        <Route path="/quizzes" element={<QuizzesPage />} />
      </Routes>
    </div>
  )
}

export default App
