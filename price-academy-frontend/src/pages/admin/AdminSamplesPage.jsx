import AdminVideoManagementPage from '../../components/admin/AdminVideoManagementPage'
import { getLessonSamplesPage } from '../../services/lessonSampleService'

const AdminSamplesPage = () => (
  <AdminVideoManagementPage
    title="Dərs nümunələri"
    description="Saytda göstərilən dərs nümunələrinə baxın və idarəetmə əməliyyatlarını seçin."
    filterId="sample-program-filter"
    fetchPage={getLessonSamplesPage}
    loadingMessage="Dərs nümunələri yüklənir..."
    emptyMessage="Dərs nümunəsi tapılmadı."
    filteredEmptyMessage="Bu xidmət üzrə dərs nümunəsi tapılmadı"
    countLabel="dərs nümunəsi"
    createModalTitle="Yeni dərs nümunəsi"
    editModalTitle="Dərs nümunəsini redaktə et"
    deleteQuestion="Bu dərs nümunəsini silmək istədiyinizə əminsiniz?"
  />
)

export default AdminSamplesPage
