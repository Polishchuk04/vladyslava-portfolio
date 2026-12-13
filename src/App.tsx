const projects = [
  { name: 'FixItMate', image: '/images/fixitmate.png', alt: 'FixItMate — home services mobile app design', href: '#work' },
  { name: 'BookwormHub', image: '/images/bookwormhub.png', alt: 'BookwormHub — reading web service design', href: '#work' },
  { name: 'The KIDS Place', image: '/images/kids-place.png', alt: 'The KIDS Place — childcare website redesign', href: '#work' },
]

export default function App() {
  return (
    <>
      <header className="header">
        <a className="brand" href="#top">Vladyslava Polishchuk</a>
        <nav className="nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className="btn-outline" href="/cv.pdf">Download CV</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">UI/UX Designer · Based in London</p>
            <h1>Making feature-rich digital<br /> products easier to navigate</h1>
            <p className="lead">
              I help product teams create intuitive interfaces, simplify user journeys and bring ideas to life through interactive prototypes.
            </p>
            <div className="actions">
              <a className="btn-solid" href="#work">Explore my work</a>
              <a className="link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <img className="portrait" src="/images/portrait.jpg" alt="Portrait of Vladyslava Polishchuk" width={480} height={440} />
        </section>

        <section className="work" id="work">
          <div className="work-head">
            <h2>Selected work</h2>
            <a className="link small" href="#work">View all projects <span aria-hidden="true">↗</span></a>
          </div>
          <ul className="cards">
            {projects.map((p) => (
              <li key={p.name}>
                <a href={p.href}>
                  <img src={p.image} alt={p.alt} width={1230} height={411} />
                  <span className="card-title">{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
