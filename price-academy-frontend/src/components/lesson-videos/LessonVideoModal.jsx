import VideoModal from '../VideoModal'

const LessonVideoModal = ({ activeVideo, onClose }) => (
  <VideoModal
    video={activeVideo?.video}
    videoId={activeVideo?.videoId}
    onClose={onClose}
  />
)

export default LessonVideoModal
