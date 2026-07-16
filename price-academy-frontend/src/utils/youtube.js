const YOUTUBE_VIDEO_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export const getYouTubeVideoId = (youtubeUrl) => {
  if (typeof youtubeUrl !== 'string' || !youtubeUrl.trim()) {
    return null;
  }

  const value = youtubeUrl.trim();

  try {
    const url = new URL(value);
    const hostname = url.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = null;

    if (hostname === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0];
    } else if (hostname === 'youtube.com' || hostname === 'm.youtube.com') {
      if (url.pathname === '/watch') {
        videoId = url.searchParams.get('v');
      } else {
        const [route, id] = url.pathname.split('/').filter(Boolean);

        if (['embed', 'shorts', 'live'].includes(route)) {
          videoId = id;
        }
      }
    }

    return videoId && YOUTUBE_VIDEO_ID_PATTERN.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
};

export const getYouTubeThumbnailUrl = (videoId) =>
  videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;

export const getYouTubeEmbedUrl = (videoId, { autoplay = true } = {}) =>
  videoId ? `https://www.youtube.com/embed/${videoId}${autoplay ? '?autoplay=1' : ''}` : null;
