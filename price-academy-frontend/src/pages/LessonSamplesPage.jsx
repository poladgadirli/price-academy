import PaginatedVideoGallery from '../components/PaginatedVideoGallery';
import lessonSamples from '../data/lessonSamples';

const LessonSamplesPage = () => (
  <PaginatedVideoGallery title="Dərs nümunələri" items={lessonSamples} />
);

export default LessonSamplesPage;
