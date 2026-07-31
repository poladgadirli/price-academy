import { Award, BookOpen, CircleHelp, Gamepad2, Users, Video } from 'lucide-react'
import AdminMenuCard from '../../components/admin/AdminMenuCard'

const menuItems = [
  {
    to: '/admin/samples',
    icon: BookOpen,
    title: 'Dərs nümunələri',
    description: 'Dərs nümunələri bölməsinə keçin.',
  },
  {
    to: '/admin/lesson-videos',
    icon: Video,
    title: 'Dərs izah videoları',
    description: 'Dərs izah videoları bölməsinə keçin.',
  },
  {
    to: '/admin/teachers',
    icon: Users,
    title: 'Müəllimlər',
    description: 'Müəllimlər bölməsinə keçin.',
  },
  {
    to: '/admin/entertainments',
    icon: Gamepad2,
    title: 'Əyləncə',
    description: 'Əyləncə materialları bölməsinə keçin.',
  },
  {
    to: '/admin/quizzes',
    icon: CircleHelp,
    title: 'Quizlər',
    description: 'Quizlər bölməsinə keçin.',
  },
  {
    to: '/admin/results',
    icon: Award,
    title: 'Nəticələr',
    description: 'Şagird nəticələri bölməsinə keçin.',
  },
]

const AdminDashboardPage = () => (
  <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
    <div className="mb-8">
      <h1 className="text-2xl font-semibold text-[#095F6D] sm:text-3xl">İdarəetmə paneli</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">İdarə etmək istədiyiniz bölməni seçin.</p>
    </div>

    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {menuItems.map((item) => <AdminMenuCard key={item.to} {...item} />)}
    </section>
  </main>
)

export default AdminDashboardPage
