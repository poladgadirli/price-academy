import AdminVideoManagementPage from '../../components/admin/AdminVideoManagementPage'
import { createLessonVideo, getLessonVideosPage, updateLessonVideo } from '../../services/lessonVideoService'

const AdminLessonVideosPage = () => (
  <AdminVideoManagementPage
    title="Dərs izah videoları"
    description="Saytda göstərilən dərs izah videolarına baxın və idarəetmə əməliyyatlarını seçin."
    filterId="lesson-video-program-filter"
    fetchPage={getLessonVideosPage}
    loadingMessage="Dərs izah videoları yüklənir..."
    emptyMessage="Dərs izah videosu tapılmadı."
    filteredEmptyMessage="Bu xidmət üzrə dərs izah videosu tapılmadı"
    countLabel="dərs izah videosu"
    createModalTitle="Yeni dərs izah videosu"
    editModalTitle="Dərs izah videosunu redaktə et"
    deleteQuestion="Bu dərs izah videosunu silmək istədiyinizə əminsiniz?"
    showMetadata
    createItem={createLessonVideo}
    createSuccessMessage="Dərs izah videosu uğurla əlavə edildi"
    enableFullEdit
    updateItem={updateLessonVideo}
    updateSuccessMessage="Dərs izah videosu uğurla redaktə edildi."
    updateFallbackMessage="Dərs izah videosunu redaktə etmək mümkün olmadı."
  />
)

export default AdminLessonVideosPage
