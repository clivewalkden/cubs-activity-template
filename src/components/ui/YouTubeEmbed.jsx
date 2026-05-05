import { useState } from 'react'

export default function YouTubeEmbed({ videoId, title }) {
  const [loaded, setLoaded] = useState(false)

  if (!videoId) return null

  return (
    <div className="youtube-container bg-gray-900 rounded-lg overflow-hidden">
      {!loaded && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer group"
          style={{
            backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          onClick={() => setLoaded(true)}
          role="button"
          aria-label={`Play video: ${title}`}
        >
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
          <div className="relative z-10 w-16 h-16 rounded-full bg-[#00a650] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="relative z-10 mt-3 text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full">
            Watch Tutorial
          </span>
        </div>
      )}
      {loaded && (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  )
}
