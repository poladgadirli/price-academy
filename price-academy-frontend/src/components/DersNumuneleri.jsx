import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import SampleCard from './samples/SampleCard';
import SampleGrid from './samples/SampleGrid';
import SampleVideoModal from './samples/SampleVideoModal';
import { getMainPageLessonSamples } from '../services/lessonSampleService';

const DersNumuneleri = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const [samples, setSamples] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const closeModal = useCallback(() => setActiveVideo(null), []);

  useEffect(() => {
    const controller = new AbortController();

    const loadSamples = async () => {
      setIsLoading(true);
      setError('');

      try {
        setSamples(await getMainPageLessonSamples({ signal: controller.signal }));
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message);
          setSamples([]);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    loadSamples();
    return () => controller.abort();
  }, []);

  const openModal = (video, videoId) => {
    setActiveVideo({ video, videoId });
  };

  return (
    <section id="lesson-samples" className="w-full scroll-mt-[92px] bg-[#EEF4FE] font-['Poppins',_sans-serif]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[60px] md:px-[80px] md:py-[96px]">
        <div className="mb-[40px] flex items-center justify-between gap-4 md:mb-[56px]">
          <h2 className="text-[24px] font-semibold text-[#095F6D] md:text-[32px]">Dərs nümunələri</h2>
          <Link
            to="/samples"
            className="flex flex-shrink-0 items-center gap-1 text-[14px] font-medium text-[#095F6D] transition-opacity hover:opacity-80 sm:text-[16px]"
          >
            Daha çox
            <ArrowRight size={18} />
          </Link>
        </div>

        {isLoading ? (
          <div className="flex min-h-[260px] items-center justify-center gap-3 rounded-[16px] border border-[#095F6D]/10 bg-white/55 text-[14px] text-[#5E929D]">
            <LoaderCircle size={24} className="animate-spin text-[#095F6D]" />
            Dərs nümunələri yüklənir...
          </div>
        ) : error ? (
          <div role="alert" className="rounded-[16px] border border-red-200 bg-red-50 px-5 py-6 text-center text-[14px] text-red-700">{error}</div>
        ) : samples.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-[#095F6D]/20 bg-white/45 px-5 py-12 text-center text-[14px] text-[#5E929D]">Dərs nümunəsi tapılmadı.</div>
        ) : (
          <SampleGrid>
            {samples.map((sample) => (
              <SampleCard key={sample.id} sample={sample} onPlay={openModal} />
            ))}
          </SampleGrid>
        )}
      </div>

      <SampleVideoModal activeVideo={activeVideo} onClose={closeModal} maxWidthClassName="max-w-[700px]" />
    </section>
  );
};

export default DersNumuneleri;
