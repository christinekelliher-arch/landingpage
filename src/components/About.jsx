const cards = [
  {
    icon: '🎯',
    title: 'What is SummitPro?',
    text: 'SummitPro is the premier annual conference for business leaders, executives, and innovators. Over two days, we bring together minds from across industries to explore the trends, strategies, and technologies shaping the future of work.',
  },
  {
    icon: '🌐',
    title: 'Who Should Attend?',
    text: 'This event is designed for C-suite executives, senior managers, entrepreneurs, and rising leaders who want to stay ahead of the curve. Whether you lead a startup or a Fortune 500, SummitPro has something for you.',
  },
  {
    icon: '🚀',
    title: 'What Will You Gain?',
    text: 'Leave with fresh perspectives, new connections, and actionable insights. Attend keynotes from world-class speakers, join hands-on workshops, and network with peers who are transforming their industries.',
  },
]

function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About the <span>Event</span></h2>
        <p className="section-subtitle">Two days of ideas, connection, and inspiration in the heart of San Francisco.</p>
        <div className="about-grid">
          {cards.map((card) => (
            <div className="about-card" key={card.title}>
              <div className="icon-circle">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
