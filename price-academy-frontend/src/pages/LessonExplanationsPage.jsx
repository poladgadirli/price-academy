import PaginatedVideoGallery from '../components/PaginatedVideoGallery';
import lessonExplanations from '../data/lessonExplanations';

const LessonExplanationsPage = () => (
  <PaginatedVideoGallery title="Dərs izah videoları" items={lessonExplanations} />
);

export default LessonExplanationsPage;
