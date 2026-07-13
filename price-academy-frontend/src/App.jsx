import React from 'react'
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

function App() {
  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] font-['Poppins',_sans-serif]">
      <Header />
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
    </div>
  )
}

export default App