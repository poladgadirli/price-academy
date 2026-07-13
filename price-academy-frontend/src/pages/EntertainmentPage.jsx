import PaginatedVideoGallery from '../components/PaginatedVideoGallery';
import entertainmentVideos from '../data/entertainmentVideos';

const EntertainmentPage = () => (
  <PaginatedVideoGallery title="Əyləncə" items={entertainmentVideos} />
);

export default EntertainmentPage;
