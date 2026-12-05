import { guides, guideUrl } from '@/lib/guides'

// Bloque de enlaces internos hacia guías, para las páginas de visa.
export function RelatedGuides({ slugs, accent }: { slugs: string[]; accent: string }) {
  const items = slugs.map((s) => guides[s]).filter(Boolean)
  if (items.length === 0) return null
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading text-2xl text-[#1A3A3A] font-bold mb-6">Guías para prepararte mejor</h2>
        <ul className="grid md:grid-cols-2 gap-4 list-none p-0">
          {items.map((g) => (
            <li key={g.slug}>
              <a
                href={guideUrl(g.slug)}
                className="block h-full rounded-2xl bg-[#F8F6F1] p-6 border-t-4 hover:shadow-md transition-shadow"
                style={{ borderColor: accent }}
              >
                <span className="font-heading text-lg font-bold text-[#1A3A3A] block mb-2">{g.title}</span>
                <span className="text-sm text-[#1A3A3A]/65 leading-relaxed block">{g.intro.split('. ')[0]}.</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
