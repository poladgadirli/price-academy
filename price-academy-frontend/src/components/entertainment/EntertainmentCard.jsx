import VideoCard from '../VideoCard'

const EntertainmentCard = ({ entertainment, onPlay, className = '', thumbnailClassName = '' }) => (
  <VideoCard
    video={{ ...entertainment, youtubeUrl: entertainment.videoUrl }}
    onPlay={onPlay}
    showSubtitle={false}
    className={className}
    thumbnailClassName={thumbnailClassName}
  />
)

export default EntertainmentCard
