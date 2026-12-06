import { ADVISORS } from '@/components/AboutData';
import CareerForm from '@/components/CareerForm';
import ContactForm from '@/components/ContactForm';
import PageBanner from '@/components/PageBanner';
import { SITE } from '@/lib/site';

export const metadata = { title: 'About Us' };

const CAREER = [
  ['PhD, IIT Bombay', '1999'],
  ['Bell Labs, USA', '2000–2001'],
  ['Faculty, EE, IIT Bombay', '2002–present'],
  ['RELSYM founded', 'October 2025'],
];

const AT_A_GLANCE = [
  ['Incorporated', 'RELSYM Solutions Pvt. Ltd. · October 2025'],
  ['Incubated', 'SINE, IIT Bombay · Mumbai, India'],
  ['Exclusive licensing rights', 'From IIT Bombay'],
  ['Research foundation', '25+ years · Mahapatra group, EE, IIT Bombay'],
  ['Results validated', 'Published with leading industrial partners'],
  ['Industry engagement', 'Foundry · Fabless · IDM · EDA · Fab-Tool'],
  ['Venture funded', 'Indian venture capital funds'],
  ['Co-founders', 'Prof. Souvik Mahapatra and Sahana Mukherjee'],
];

export default function About() {
  return (
    <>
      <PageBanner
        eyebrow="ABOUT RELSYM"
        title="Team and advisors"
        text="Technical leadership, advisor network, and opportunities to join the RELSYM team."
        variant="about"
        action={{ href: '#contact', label: 'Contact us' }}
      />
      <div className="about-page wrap">
        <section className="about-overview" aria-labelledby="about-overview-title">
          <div className="about-overview-heading">
            <span className="eyebrow">AT A GLANCE</span>
            <h2 id="about-overview-title">RELSYM at a Glance</h2>
            <p>
              RELSYM Solutions Pvt. Ltd. is a deep-tech company spun out of Prof. Souvik Mahapatra’s research at IIT Bombay and incubated at the Society for Innovation and Entrepreneurship (SINE), IIT Bombay. RELSYM predicts how semiconductor chips age and fail, helping fabs and fabless design teams build reliability in rather than pad for it.
            </p>
            <span className="about-overview-tagline">Reliable Platform for Reliability Simulation™ · Semiconductor CMOS Technology and Design</span>
          </div>
          <div className="about-glance-grid">
            {AT_A_GLANCE.map(([label, detail]) => (
              <article className="about-glance-item" key={label}>
                <span>{label}</span>
                <strong>{detail}</strong>
              </article>
            ))}
          </div>
        </section>
        <a className="company-link" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
          RELSYM on LinkedIn: company page ↗
        </a>

        <section className="founder-section">
          <div className="founder-photo">
            <img src="/team/founder.jpg" width="450" height="600" alt="Prof. Souvik Mahapatra" />
          </div>
          <div className="founder-content">
            <span className="eyebrow">TECHNICAL LEADERSHIP</span>
            <h2>Prof. Souvik Mahapatra</h2>
            <p className="founder-role">Lead Technical Founder</p>
            <p>25+ years of semiconductor reliability research at IIT Bombay, spanning device degradation, modeling and circuit aging.</p>
            <a className="textlink" href="https://www.linkedin.com/in/souvik-mahapatra-3a2757385/" target="_blank" rel="noopener noreferrer">
              LinkedIn: souvik-mahapatra ↗
            </a>
            <ol className="about-timeline">
              {CAREER.map(([event, date]) => (
                <li key={event}><strong>{event}</strong><span>{date}</span></li>
              ))}
            </ol>
            <dl className="about-facts">
              <dt>Fellow</dt>
              <dd>Institute of Electrical and Electronics Engineers (IEEE) · Indian National Science Academy (INSA) · Indian National Academy of Engineering (INAE) · Indian Academy of Sciences (IASc)</dd>
              <dt>Named model</dt>
              <dd>
                Chip-reliability model named in his honor; Synopsys award ·{' '}
                <a className="textlink" href="https://www.iitb.ac.in/breaking-news/prof-souvik-mahapatra-department-electrical-engineering-honoured-named-model-chip" target="_blank" rel="noopener noreferrer">
                  IIT Bombay news
                </a>
              </dd>
              <dt>Research interaction</dt>
              <dd>Intel, Synopsys, Micron, Applied Materials, IBM, Samsung (IIT Bombay projects / consulting)</dd>
              <dt>Publications</dt>
              <dd>
                <a className="textlink" href="https://scholar.google.com/citations?user=5j5CLuEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">
                  Google Scholar profile ↗
                </a>
              </dd>
            </dl>
          </div>
        </section>
        <section className="advisor-section">
          <div className="advisor-heading">
            <span className="eyebrow">MANAGEMENT & ADVISOR NETWORK</span>
            <p>Semiconductor manufacturing, EDA and device modeling, fabless go-to-market and scaling deep-tech software businesses.</p>
          </div>
          <div className="advisor-grid">
            {ADVISORS.map((advisor) => (
              <article className="advisor-card" key={advisor.name}>
                <img src={advisor.img} width="120" height="120" alt={advisor.name} />
                <div>
                  <h3>{advisor.name} <span>({advisor.country})</span></h3>
                  <p>{advisor.bg}</p>
                  {advisor.href ? (
                    <a className="textlink" href={advisor.href} target="_blank" rel="noopener noreferrer">
                      LinkedIn: {advisor.handle.replace('linkedin.com/in/', '')} ↗
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="product-team-banner" aria-labelledby="product-team-title">
          <h2 id="product-team-title">PRODUCT &amp; APPLICATION TEAM</h2>
          <p>Cross-functional product development, application development, validation, UI/UX and customer support, built around the licensed IIT Bombay technology.</p>
        </section>

        <section className="team-contact">
          <div className="contact-block" id="contact">
            <span className="eyebrow">CONTACT US</span>
            <h2>Customers</h2>
            <a className="contact-email" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <ContactForm />
          </div>
          <div className="career-block">
            <span className="eyebrow">CAREER OPPORTUNITIES</span>
            <h2>Join RELSYM</h2>
            <a className="career-email" href="mailto:operations@relsym.com">operations@relsym.com</a>
            <CareerForm />
          </div>
        </section>
        <img className="team-statement-logo" src="/brand/logo.png" width="300" height="150" alt="RELSYM — Reliable Platform for Reliability Simulation" />
      </div>
    </>
  );
}
