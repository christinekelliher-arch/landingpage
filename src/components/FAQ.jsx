import { useState } from 'react'

const faqs = [
  {
    q: 'How do I register for the event?',
    a: 'Simply fill in the registration form at the bottom of this page with your name, email, and company. You will receive a confirmation email within 24 hours with all event details.',
  },
  {
    q: 'Is there parking available at the venue?',
    a: 'Yes, the Moscone Center has paid parking on-site. We recommend arriving early as spaces fill up quickly. Public transit (BART and Muni) is also a convenient option — the venue is a short walk from Powell Street station.',
  },
  {
    q: 'What is the dress code?',
    a: 'Business casual is recommended. The event includes a formal cocktail reception on the evening of Day 1, for which smart casual or cocktail attire is appropriate.',
  },
  {
    q: 'Can I get a refund if I can no longer attend?',
    a: 'Full refunds are available up to 30 days before the event. Cancellations made 15–30 days before the event receive a 50% refund. Unfortunately, no refunds can be issued within 14 days of the event. You may transfer your ticket to a colleague at any time.',
  },
  {
    q: 'Will the sessions be recorded or available online?',
    a: 'Yes! All keynote sessions and select panels will be recorded and made available to registered attendees within two weeks of the event. Workshop sessions are in-person only.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-alt">
      <div className="container">
        <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
        <p className="section-subtitle">Got questions? We've got answers.</p>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <div className={`faq-item ${openIndex === index ? 'open' : ''}`} key={index}>
              <button className="faq-question" onClick={() => toggle(index)}>
                {item.q}
                <span className="faq-chevron">▾</span>
              </button>
              <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
