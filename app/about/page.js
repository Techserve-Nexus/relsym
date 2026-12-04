import Hero from '@/components/Hero';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/site';
import { ADVISORS, FACTS, TIMELINE } from '@/components/AboutData';

export const metadata = {
  title: 'About',
  description: 'RelSym is an IIT Bombay spinout turning decades of semiconductor reliability research into engineering software. Team, advisors and contact.',
};

export default function About() {
  return (
    <>
      <Hero
        eyebrow="ABOUT RELSYM"
        title="Semiconductor reliability, engineered in software."
        variant="about"
        image="/team/founder.jpg"
        imageAlt="Prof. Souvik Mahapatra, Lead Technical Founder"
        imageLabel="RESEARCH / IIT BOMBAY"
        imageCaption="THE PEOPLE BEHIND RELSYM"
      >
        <p>An IIT Bombay spinout commercializing physics-based semiconductor reliability technology, incorporated in October 2025.</p>
      </Hero>

      <section className="section wrap">
        <span className="eyebrow">OPENING</span>
        <h2>From research to engineering practice.</h2>
        <p className="lead">RelSym is an IIT Bombay spinout commercializing physics-based semiconductor reliability technology developed through more than 25 years of research led by Prof. Souvik Mahapatra.</p>
        <div className="deckgrid" style={{ marginTop: 30 }}>
          {FACTS.map((f) => <div className="detail" key={f}><p>{f}</p></div>)}
        </div>
      </section>

      <section className="section wrap" id="leadership">
        <span className="eyebrow">TECHNICAL LEADERSHIP</span>
        <h2>Prof. Souvik Mahapatra</h2>
        <div className="profile">
          <img src="/team/founder.jpg" width="450" height="600" alt="Prof. Souvik Mahapatra" />
          <div>
            <h3>Lead Technical Founder</h3>
            <p>25+ years of semiconductor reliability research at IIT Bombay, spanning device degradation, modeling and circuit aging.</p>
            <div className="timeline">
              {TIMELINE.map(([t, y]) => <div key={t}><b>{t}</b><small>{y}</small></div>)}
            </div>
            <dl className="facts">
              <dt>Fellow</dt>
              <dd>Institute of Electrical and Electronics Engineers (IEEE) · Indian National Science Academy (INSA) · Indian National Academy of Engineering (INAE) · Indian Academy of Sciences (IASc)</dd>
              <dt>Named model</dt>
              <dd>Chip-reliability model named in his honor; Synopsys award ·{' '}
                <a className="textlink" href="https://www.iitb.ac.in/breaking-news/prof-souvik-mahapatra-department-electrical-engineering-honoured-named-model-chip" target="_blank" rel="noopener noreferrer">IIT Bombay news</a>
              </dd>
              <dt>Research interaction</dt>
              <dd>Intel, Synopsys, Micron, Applied Materials, IBM, Samsung (IIT Bombay projects / consulting)</dd>
              <dt>Publications</dt>
              <dd><a className="textlink" href="https://scholar.google.com/citations?user=5j5CLuEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Google Scholar profile</a></dd>
              <dt>LinkedIn</dt>
              <dd><a className="textlink" href="https://www.linkedin.com/in/souvik-mahapatra-3a2757385/" target="_blank" rel="noopener noreferrer">Prof. Souvik Mahapatra</a></dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="section wrap" id="advisors">
        <span className="eyebrow">ADVISORS</span>
        <h2>Industry experience across the ecosystem</h2>
        <p className="lead">Semiconductor manufacturing, EDA and device modeling, fabless go-to-market and scaling deep-tech software businesses.</p>
        <div className="three" style={{ marginTop: 30 }}>
          {ADVISORS.map((a) => (
            <div className="person" key={a.name}>
              <img src={a.img} alt={a.name} />
              <h3>{a.name} <small>({a.country})</small></h3>
              <p>{a.bg}</p>
              <a className="textlink" href={a.href} target="_blank" rel="noopener noreferrer">LinkedIn: {a.handle.replace('linkedin.com/in/', '')}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap" id="team">
        <span className="eyebrow">PRODUCT &amp; APPLICATION TEAM</span>
        <h2>Product and application development</h2>
        <p className="lead">Cross-functional product development, application development, validation, UI/UX and customer support, built around the licensed IIT Bombay technology.</p>
      </section>

      <section className="section wrap" id="investors">
        <span className="eyebrow">INVESTORS</span>
        <h2>Venture funded</h2>
        <p className="lead">Indian VC funds.</p>
      </section>

      <section className="section wrap" id="contact">
        <span className="eyebrow">CONTACT</span>
        <h2>Let’s talk reliability.</h2>
        <p className="lead">Tell us about your engineering challenge — a reliability dataset, technology decision or circuit-aging use case.</p>
        <div className="contactgrid" style={{ marginTop: 30 }}>
          <ContactForm />
          <aside>
            <h3>Contact details</h3>
            <p><b>Customers</b><br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p><b>Prospective employees</b><br /><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">RelSym on LinkedIn ↗</a></p>
            <h3 style={{ marginTop: 28 }}>Address</h3>
            <address>{SITE.address.map((l) => <span key={l}>{l}<br /></span>)}</address>
            <p>Please do not include confidential design data in your initial inquiry.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
