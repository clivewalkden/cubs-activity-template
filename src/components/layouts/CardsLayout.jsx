import { cards } from '../../data/activity'

function SimpleCard({ card }) {
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-gray-900">{card.title}</h2>
        {card.badge && (
          <span className="flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-[#00a650] text-white">
            {card.badge}
          </span>
        )}
      </div>

      <div className="px-5 py-4 flex flex-col gap-4 flex-1">
        {card.description && (
          <p className="text-sm text-gray-700 leading-relaxed">{card.description}</p>
        )}

        {card.details?.length > 0 && (
          <ul className="space-y-1.5">
            {card.details.map((detail, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-gray-700">
                <span className="text-[#00a650] flex-shrink-0 mt-0.5">•</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}

        {card.resources?.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7b2d8b] mb-1.5">
              Resources needed
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {card.resources.map((r, i) => (
                <li key={i} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}

        {card.tip && (
          <div className="mt-auto bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex gap-2.5">
            <span className="text-lg leading-none flex-shrink-0">💡</span>
            <p className="text-sm text-amber-900 leading-relaxed">{card.tip}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default function CardsLayout() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {cards.map((card) => (
        <SimpleCard key={card.id} card={card} />
      ))}
    </div>
  )
}
