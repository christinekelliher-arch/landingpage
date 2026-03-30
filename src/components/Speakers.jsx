const speakers = [
  {
    initials: 'AC',
    gradient: 'linear-gradient(135deg, #00f5d4, #0090a8)',
    name: 'Alexandra Chen',
    title: 'CEO, Horizon Ventures',
    bio: 'Alexandra has spent 20 years building high-growth companies in Southeast Asia and Silicon Valley. She is a frequent Forbes contributor and champion of purpose-driven business.',
  },
  {
    initials: 'MW',
    gradient: 'linear-gradient(135deg, #7b2ff7, #c47aff)',
    name: 'Marcus Webb',
    title: 'Head of Innovation, GlobalTech',
    bio: 'Marcus leads a 300-person R&D lab focused on enterprise AI and automation. His work has been featured in Wired, MIT Technology Review, and The Economist.',
  },
  {
    initials: 'PN',
    gradient: 'linear-gradient(135deg, #f97316, #fbbf24)',
    name: 'Priya Nair',
    title: 'Author & Leadership Coach',
    bio: 'Priya is the bestselling author of "Lead Forward" and an executive coach to senior leaders across the Fortune 100. She speaks globally on resilience and organizational culture.',
  },
  {
    initials: 'DO',
    gradient: 'linear-gradient(135deg, #0ea5e9, #7b2ff7)',
    name: 'David Osei',
    title: 'VP Strategy, Apex Industries',
    bio: 'David oversees global strategy for a $4B industrial group. He is passionate about sustainable growth and has led expansion into 12 new markets in the last five years.',
  },
]

function Speakers() {
  return (
    <section id="speakers">
      <div className="container">
        <h2 className="section-title">Featured <span>Speakers</span></h2>
        <p className="section-subtitle">World-class leaders sharing insights you won't find anywhere else.</p>
        <div className="speakers-grid">
          {speakers.map((s) => (
            <div className="speaker-card" key={s.name}>
              <div className="speaker-avatar" style={{ background: s.gradient }}>
                {s.initials}
              </div>
              <div className="speaker-name">{s.name}</div>
              <div className="speaker-title">{s.title}</div>
              <p className="speaker-bio">{s.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Speakers
