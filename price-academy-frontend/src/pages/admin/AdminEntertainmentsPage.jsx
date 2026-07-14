import AdminVideoManagementPage from '../../components/admin/AdminVideoManagementPage'
import {
  createEntertainment,
  deleteEntertainment,
  getEntertainmentsPage,
  updateEntertainment,
} from '../../services/entertainmentService'

const AdminEntertainmentsPage = () => (
  <AdminVideoManagementPage
    title="Əyləncə"
    description="Saytda göstərilən əyləncə videolarına baxın və onları idarə edin."
    filterId="entertainment-program-filter"
    fetchPage={getEntertainmentsPage}
    loadingMessage="Əyləncə videoları yüklənir..."
    emptyMessage="Əyləncə videosu tapılmadı."
    filteredEmptyMessage="Bu xidmət üzrə əyləncə videosu tapılmadı"
    countLabel="əyləncə videosu"
    createModalTitle="Yeni əyləncə videosu"
    editModalTitle="Əyləncə videosunu redaktə et"
    deleteQuestion="Bu əyləncə videosunu silmək istədiyinizə əminsiniz?"
    showMetadata
    createItem={createEntertainment}
    createSuccessMessage="Əyləncə videosu uğurla əlavə edildi."
    enableFullEdit
    updateItem={updateEntertainment}
    updateSuccessMessage="Əyləncə videosu uğurla redaktə edildi."
    updateFallbackMessage="Əyləncə videosunu redaktə etmək mümkün olmadı."
    urlField="videoUrl"
    deleteItem={deleteEntertainment}
    deleteSuccessMessage="Əyləncə videosu uğurla silindi."
    deleteFallbackMessage="Əyləncə videosunu silmək mümkün olmadı."
  />
)

export default AdminEntertainmentsPage
