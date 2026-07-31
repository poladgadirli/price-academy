import VideoCard from '../VideoCard'

const LessonVideoCard = ({ video, onPlay, className = '', thumbnailClassName = '' }) => (
  <VideoCard
    video={video}
    onPlay={onPlay}
    className={className}
    thumbnailClassName={thumbnailClassName}
  />
)

export default LessonVideoCard
