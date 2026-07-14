import AdminVideoManagementPage from '../../components/admin/AdminVideoManagementPage'
import { createLessonSample, getLessonSamplesPage, updateLessonSample } from '../../services/lessonSampleService'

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
    createItem={createLessonSample}
    createSuccessMessage="Dərs nümunəsi uğurla əlavə edildi."
    enableFullEdit
    updateItem={updateLessonSample}
    updateSuccessMessage="Dərs nümunəsi uğurla redaktə edildi."
    updateFallbackMessage="Dərs nümunəsini redaktə etmək mümkün olmadı."
  />
)

export default AdminSamplesPage
