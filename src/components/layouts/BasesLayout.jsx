import { bases, easeConfig, priorityConfig } from '../../data/activity'
import YouTubeEmbed from '../ui/YouTubeEmbed'

function BaseCard({ base, index }) {
  const ease = easeConfig[base.ease]
  const priority = base.priority ? priorityConfig[base.priority] : null

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
      {/* Card header */}
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#00a650] text-white text-sm font-bold flex items-center justify-center">
            {index + 1}
          </span>
          <h2 className="text-lg font-bold text-gray-900 leading-tight">{base.name}</h2>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {priority && (
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${priority.color}`}>
              {priority.icon} {base.priority}
            </span>
          )}
          {ease && (
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${ease.color}`}>
              {ease.label}
            </span>
          )}
        </div>
      </div>

      {/* Video (optional) */}
      {base.youtubeId && (
        <div className="p-4">
          <YouTubeEmbed videoId={base.youtubeId} title={base.name} />
        </div>
      )}

      {/* Content */}
      <div className="px-5 pb-5 pt-4 flex flex-col gap-4 flex-1">
        {base.use && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7b2d8b] mb-1.5">
              Why we do this
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">{base.use}</p>
          </div>
        )}

        {base.steps?.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7b2d8b] mb-1.5">
              How to do it
            </h3>
            <ol className="space-y-1.5">
              {base.steps.map((step, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-gray-700">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#00a650]/15 text-[#00a650] text-xs font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {base.tip && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex gap-2.5">
            <span className="text-lg leading-none flex-shrink-0">💡</span>
            <p className="text-sm text-amber-900 leading-relaxed">{base.tip}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default function BasesLayout() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {bases.map((base, index) => (
        <BaseCard key={base.id} base={base} index={index} />
      ))}
    </div>
  )
}
