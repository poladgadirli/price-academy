import VideoModal from '../VideoModal'

const SampleVideoModal = ({ activeVideo, onClose, maxWidthClassName }) => (
  <VideoModal
    video={activeVideo?.video}
    videoId={activeVideo?.videoId}
    onClose={onClose}
    maxWidthClassName={maxWidthClassName}
  />
)

export default SampleVideoModal
