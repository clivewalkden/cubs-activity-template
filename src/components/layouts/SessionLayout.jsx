import { session } from '../../data/activity'

function TimelineItem({ item, isLast }) {
  return (
    <div className="flex gap-4">
      {/* Time column */}
      <div className="flex flex-col items-center w-16 flex-shrink-0">
        <span className="text-sm font-bold text-[#00a650] whitespace-nowrap">{item.time}</span>
        {!isLast && <div className="flex-1 w-px bg-gray-200 mt-2" />}
      </div>

      {/* Content */}
      <div className={`pb-6 flex-1 ${isLast ? '' : ''}`}>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center justify-between gap-3">
            <h2 className="font-bold text-gray-900">{item.title}</h2>
            <div className="flex items-center gap-3 flex-shrink-0">
              {item.durationMins && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  {item.durationMins} min
                </span>
              )}
              {item.leader && (
                <span className="text-xs font-medium text-[#7b2d8b] bg-purple-50 px-2 py-0.5 rounded-full">
                  {item.leader}
                </span>
              )}
            </div>
          </div>
          <div className="px-4 py-3 flex flex-col gap-3">
            {item.description && (
              <p className="text-sm text-gray-700 leading-relaxed">{item.description}</p>
            )}
            {item.subItems?.length > 0 && (
              <div className="flex flex-col gap-2">
                {item.subItems.map((sub, i) => (
                  <div key={i} className="flex gap-3 bg-gray-50 rounded-lg px-3 py-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#00a650] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{sub.title}</p>
                      {sub.description && (
                        <p className="text-xs text-gray-600 mt-0.5">{sub.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SessionLayout() {
  return (
    <div className="flex flex-col gap-0">
      {session.badges?.length > 0 && (
        <div className="mb-5 bg-white border border-gray-100 rounded-xl px-5 py-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7b2d8b] mb-2">
            Badges &amp; Objectives
          </p>
          <div className="flex flex-wrap gap-3">
            {session.badges.map((badge, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-sm font-bold text-gray-900">{badge.name}</span>
                <ul className="flex flex-col gap-0.5">
                  {badge.objectives.map((obj, j) => (
                    <li key={j} className="text-xs text-gray-600 flex gap-1.5 items-start">
                      <span className="text-[#00a650] mt-0.5">•</span>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {session.items.map((item, index) => (
        <TimelineItem
          key={item.id}
          item={item}
          isLast={index === session.items.length - 1}
        />
      ))}
    </div>
  )
}
