import VideoCard from '../VideoCard'

const SampleCard = ({ sample, onPlay, showSubtitle = true, className = '', thumbnailClassName = '' }) => (
  <VideoCard
    video={{
      ...sample,
      subtitle: sample.programName
        ? `Video nümunə · ${sample.programName}`
        : 'Video nümunə',
    }}
    onPlay={onPlay}
    showSubtitle={showSubtitle}
    className={className}
    thumbnailClassName={thumbnailClassName}
  />
)

export default SampleCard
