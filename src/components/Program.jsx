const schedule = [
  {
    time: '9:00 AM',
    tag: 'keynote',
    tagLabel: 'Keynote',
    title: 'Welcome & Opening Keynote',
    desc: 'Kicking off two days of ideas with an inspiring address on the state of global business.',
  },
  {
    time: '10:30 AM',
    tag: 'panel',
    tagLabel: 'Panel',
    title: 'AI in the Enterprise: Hype vs. Reality',
    desc: 'Industry leaders debate how artificial intelligence is genuinely transforming operations today.',
  },
  {
    time: '12:00 PM',
    tag: 'break',
    tagLabel: 'Break',
    title: 'Networking Lunch & Expo Hall',
    desc: 'Connect with peers over lunch and visit exhibitors showcasing the latest business tools.',
  },
  {
    time: '2:00 PM',
    tag: 'workshop',
    tagLabel: 'Workshop',
    title: 'Building Resilient Teams in a Hybrid World',
    desc: 'Hands-on session exploring leadership strategies for distributed and hybrid workplaces.',
  },
  {
    time: '4:00 PM',
    tag: 'keynote',
    tagLabel: 'Keynote',
    title: 'Closing Keynote & Cocktail Reception',
    desc: 'Day-one wrap-up followed by an evening reception to celebrate new ideas and connections.',
  },
]

function Program() {
  return (
    <section id="program" className="section-alt">
      <div className="container">
        <h2 className="section-title"><span>Program</span> Schedule</h2>
        <p className="section-subtitle">Day 1 highlights — September 18, 2025</p>
        <div className="timeline">
          {schedule.map((item) => (
            <div className="timeline-item" key={item.time}>
              <div className="timeline-time">{item.time}</div>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <span className={`timeline-tag tag-${item.tag}`}>{item.tagLabel}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Program
