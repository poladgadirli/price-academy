import { useState } from 'react'

const PLACEHOLDER_IMAGE_URL = '/assets/img/person.jpg'

const StudentImage = ({ src, alt, className = '', placeholderClassName = 'p-8' }) => {
  const hasSource = typeof src === 'string' && src.trim().length > 0
  const [failedSource, setFailedSource] = useState(null)
  const isPlaceholder = !hasSource || failedSource === src

  return (
    <img
      src={isPlaceholder ? PLACEHOLDER_IMAGE_URL : src}
      alt={alt}
      onError={() => setFailedSource(src)}
      className={`${className} ${isPlaceholder ? `object-contain ${placeholderClassName}` : 'object-cover'}`}
    />
  )
}

export default StudentImage
