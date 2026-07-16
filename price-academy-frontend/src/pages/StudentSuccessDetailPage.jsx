import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, Award, LoaderCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import AchievementImageModal from '../components/student-success/AchievementImageModal'
import StudentImage from '../components/student-success/StudentImage'
import { getStudentSuccessById } from '../services/studentSuccessService'
import { getYouTubeEmbedUrl, getYouTubeVideoId } from '../utils/youtube'

const StudentSuccessDetailPage = () => {
  const { id } = useParams()
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isAchievementOpen, setIsAchievementOpen] = useState(false)
  const closeAchievement = useCallback(() => setIsAchievementOpen(false), [])

  useEffect(() => {
    const controller = new AbortController()

    const loadResult = async () => {
      setIsLoading(true)
      setError('')

      try {
        setResult(await getStudentSuccessById(id, { signal: controller.signal }))
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
          setResult(null)
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadResult()
    return () => controller.abort()
  }, [id])

  const videoId = getYouTubeVideoId(result?.youtubeUrl)

  return (
    <>
      <main className="min-h-[calc(100vh-76px)] bg-[#EEF4FE]">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-10 md:px-12 md:py-14 lg:px-16 lg:py-16">
          <Link
            to="/results"
            className="mb-8 inline-flex items-center gap-2 rounded-[9px] border border-[#095F6D]/20 bg-white px-4 py-2.5 text-[14px] font-medium text-[#095F6D] shadow-sm transition-colors hover:border-[#095F6D] hover:bg-[#095F6D] hover:text-white"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Geri
          </Link>

          {isLoading ? (
            <div className="flex min-h-[420px] items-center justify-center gap-3 rounded-[24px] border border-[#095F6D]/10 bg-white/55 text-[14px] text-[#5E929D]">
              <LoaderCircle size={27} className="animate-spin text-[#095F6D]" />
              Nəticə məlumatları yüklənir...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-[20px] border border-red-200 bg-red-50 px-5 py-8 text-center text-[14px] text-red-700">
              {error}
            </div>
          ) : result ? (
            <div className="space-y-8">
              <section className="grid overflow-hidden rounded-[26px] border border-[#DCE8EA] bg-white shadow-[0_20px_55px_-30px_rgba(9,95,109,0.45)] lg:grid-cols-[420px_1fr]">
                <div className="min-h-[340px] bg-[#EAF2F3] lg:min-h-[480px]">
                  <StudentImage
                    src={result.studentImageUrl}
                    alt={result.studentName}
                    className="h-full w-full"
                    placeholderClassName="p-12"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#EAF2F3] text-[#095F6D]">
                    <Award size={25} aria-hidden="true" />
                  </div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5E929D]">{result.studentName}</p>
                  <h1 className="mt-3 text-[28px] font-semibold leading-tight text-[#095F6D] md:text-[38px]">{result.title}</h1>
                  {result.description && (
                    <p className="mt-6 whitespace-pre-line text-[15px] leading-7 text-[#607A80] md:text-[16px]">
                      {result.description}
                    </p>
                  )}
                </div>
              </section>

              {result.achievementImageUrl && (
                <section className="rounded-[24px] border border-[#DCE8EA] bg-white p-5 shadow-[0_16px_45px_-30px_rgba(9,95,109,0.4)] sm:p-8">
                  <h2 className="text-[22px] font-semibold text-[#095F6D] md:text-[26px]">Nailiyyət</h2>
                  <p className="mt-2 text-sm text-[#5E929D]">Şəkli böyütmək üçün üzərinə klikləyin.</p>
                  <button
                    type="button"
                    onClick={() => setIsAchievementOpen(true)}
                    className="group mt-6 block w-full overflow-hidden rounded-[16px] bg-[#EAF2F3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3E7D89]/25"
                    aria-label="Nailiyyət şəklini böyüt"
                  >
                    <img
                      src={result.achievementImageUrl}
                      alt={`${result.studentName} nailiyyəti`}
                      className="max-h-[620px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </button>
                </section>
              )}

              {videoId && (
                <section className="rounded-[24px] border border-[#DCE8EA] bg-white p-5 shadow-[0_16px_45px_-30px_rgba(9,95,109,0.4)] sm:p-8">
                  <h2 className="text-[22px] font-semibold text-[#095F6D] md:text-[26px]">Uğur videosu</h2>
                  <div className="mt-6 aspect-video overflow-hidden rounded-[16px] bg-black">
                    <iframe
                      className="h-full w-full"
                      src={getYouTubeEmbedUrl(videoId, { autoplay: false })}
                      title={`${result.studentName} uğur videosu`}
                      allow="encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </section>
              )}
            </div>
          ) : null}
        </div>
      </main>
      <Footer />

      <AchievementImageModal
        imageUrl={isAchievementOpen ? result?.achievementImageUrl : null}
        title={`${result?.studentName ?? ''} nailiyyəti`}
        onClose={closeAchievement}
      />
    </>
  )
}

export default StudentSuccessDetailPage
