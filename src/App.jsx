import { useEffect, useState } from 'react';

let kitPromise;

function loadKit() {
  if (!kitPromise) {
    const addScript = (src) =>
      new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.type = 'module';
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });

    kitPromise = addScript('/assets/system.js')
      .then(() => addScript('/assets/motion/motion.js'))
      .then(() => addScript('/assets/layout/layout.js'));
  }
  return kitPromise;
}

function Photo({ name, alt, sizes, subject, width = 960, height = 720, eager = false, className }) {
  return (
    <img
      className={className}
      src={`/assets/img/${name}-960.jpg`}
      srcSet={`/assets/img/${name}-500.jpg 500w, /assets/img/${name}-960.jpg 960w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
      data-source="stand-in"
      data-subject={subject}
    />
  );
}

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

const NAV = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'quote', label: 'Quote' },
];

export default function App() {
  const [current, setCurrent] = useState('');

  useEffect(() => {
    loadKit().catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => {
      let found = '';
      for (const item of NAV) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) found = item.id;
      }
      setCurrent(found);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top">ProPlumb</a>
          <nav className="nav__links" aria-label="Main">
            {NAV.map((item) => (
              <div className="nav__item" key={item.id}>
                <a
                  className={`nav__link${current === item.id ? ' is-current' : ''}`}
                  href={`#${item.id}`}
                  aria-current={current === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </div>
            ))}
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#quote">Request a quote</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section
          className="hero hero--split"
          data-enter
          aria-labelledby="hero-h"
          style={{ '--hpadb': '80px' }}
        >
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="hero__kicker"><span className="dot" aria-hidden="true" />6 services for repairs and installations</p>
                <h1 id="hero-h">Plumbing repairs and installations</h1>
                <p className="hero__lead">
                  Pipework, leaks, drains, water heaters and bathrooms for homes and businesses. Tell us what the job is
                  and where the property is.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#quote">Request a quote<Arrow /></a>
                  <a className="link" href="#services">See the services</a>
                </div>
              </div>
              <div className="hero__media span-6 start-7">
                <img
                  src="/plumber-Hero.jpg"
                  alt="A plumber working on pipework"
                  width="1920"
                  height="1080"
                  fetchPriority="high"
                  data-source="client"
                  data-subject="plumber at work"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="services-h">Plumbing services.</h2>
                <p>Six services, from a single leak to a full bathroom.</p>
              </div>
              <ul className="rows">
                <li>
                  <span className="rows__name">Pipe repair and replacement</span>
                  <p>Leaks, bursts and old runs of pipe, repaired or replaced.</p>
                  <span className="rows__value">Repair</span>
                </li>
                <li>
                  <span className="rows__name">Drain cleaning</span>
                  <p>Blocked sinks, baths, showers and waste pipes cleared.</p>
                  <span className="rows__value">Clearance</span>
                </li>
                <li>
                  <span className="rows__name">Water heater services</span>
                  <p>Repair and replacement of water heaters.</p>
                  <span className="rows__value">Repair</span>
                </li>
                <li>
                  <span className="rows__name">Emergency plumbing</span>
                  <p>For a leak or failure that cannot wait.</p>
                  <span className="rows__value">Call-out</span>
                </li>
                <li>
                  <span className="rows__name">Commercial plumbing</span>
                  <p>Pipework, washrooms and drains for business premises.</p>
                  <span className="rows__value">Contract</span>
                </li>
                <li>
                  <span className="rows__name">Bathroom and kitchen</span>
                  <p>Taps, showers, wastes and complete installations.</p>
                  <span className="rows__value">Install</span>
                </li>
              </ul>
            </div>
            <figure className="develop span-6 start-7" data-moment="picture-develops">
              <Photo
                name="photo-f53892282"
                alt="Copper water pipes running along a wall"
                sizes="(max-width: 1023px) 100vw, 50vw"
                subject="copper water pipes"
                width={960}
                height={720}
              />
            </figure>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">Plumbing work.</h2>
              <p>Boilers, bathrooms and pipework.</p>
            </div>
            <div className="grid work-grid">
              <figure className="frame frame--photo frame--square">
                <Photo
                  className="frame__img"
                  name="photo-f12154183"
                  alt="A wall-mounted boiler and its pipework"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  subject="wall-mounted boiler"
                  width={960}
                  height={720}
                />
              </figure>
              <figure className="frame frame--photo frame--square">
                <Photo
                  className="frame__img"
                  name="photo-f57511800"
                  alt="A bathroom being renovated"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  subject="bathroom renovation"
                  width={960}
                  height={636}
                />
              </figure>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="process"
          style={{ '--h': 2 }}
          data-moment="pinned-chapters"
          aria-labelledby="process-h"
        >
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="process-h">Process: from first message to booked job</h2>
              <p className="mo-pc__lead"><a className="link" href="#quote">Start with the job</a></p>
              <ol className="mo-pc__steps">
                <li className="mo-pc__step">
                  <h3>Describe the repair</h3>
                  <p>A leak, a blocked drain, a water heater or a bathroom. Tell us what you can see and where the property is.</p>
                  <figure className="mo-pc__visual">
                    <Photo
                      name="photo-f6598173"
                      alt="A bathroom sink and its chrome tap"
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      subject="bathroom sink"
                      width={960}
                      height={720}
                      eager
                    />
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>The repair quote</h3>
                  <p>The work and the price are set out before you agree to it.</p>
                  <figure className="mo-pc__visual">
                    <Photo
                      name="photo-f107345524"
                      alt="A caliper measuring the inside of a copper pipe"
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      subject="caliper measuring a pipe"
                      width={960}
                      height={960}
                      eager
                    />
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Book the visit</h3>
                  <p>Choose a time and the work is booked in.</p>
                  <figure className="mo-pc__visual">
                    <Photo
                      name="photo-f17129694"
                      alt="A pipe wrench on a workbench"
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      subject="pipe wrench"
                      width={960}
                      height={612}
                      eager
                    />
                  </figure>
                </li>
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        <section className="section" id="quote" aria-labelledby="quote-h">
          <div className="wrap grid grid--top">
            <div className="span-5 quote-copy">
              <div className="section-head">
                <h2 id="quote-h">Request a plumbing quote</h2>
                <p>Send the job details and location. We set out the work and the price before you decide to go ahead.</p>
              </div>
              <ul className="quote-points">
                <li><span className="quote-points__label">1</span><span>Tell us what is wrong and where the property is.</span></li>
                <li><span className="quote-points__label">2</span><span>We reply with the work and the price.</span></li>
                <li><span className="quote-points__label">3</span><span>You choose a time if you want to go ahead.</span></li>
              </ul>
            </div>

            <div className="card span-6 start-7 quote-form">
              <p className="t-label">Quote request</p>
              <h3>Tell us about the job</h3>
              <form
                className="form"
                action="mailto:hello@proplumb.example?subject=Plumbing%20quote%20request"
                method="get"
                data-endpoint=""
                data-sent="Your request is ready to send."
                data-failed="Could not send the request. Your details are still here."
                noValidate
              >
                <div className="field">
                  <label htmlFor="f-name">Name</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" placeholder="Your name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Write the name the request is under.</p>
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="name@example.com" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p>
                </div>
                <div className="field">
                  <label htmlFor="f-phone">Phone (optional)</label>
                  <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Phone number" />
                </div>
                <div className="field">
                  <label htmlFor="f-job">Service</label>
                  <select id="f-job" name="job" required aria-describedby="f-job-err" defaultValue="">
                    <option value="">Choose a service</option>
                    <option>Pipe repair or replacement</option>
                    <option>Drain cleaning</option>
                    <option>Water heater</option>
                    <option>Emergency plumbing</option>
                    <option>Commercial plumbing</option>
                    <option>Bathroom or kitchen</option>
                    <option>Something else</option>
                  </select>
                  <p className="field__error" id="f-job-err" hidden>Choose the service that fits best.</p>
                </div>
                <div className="field field--full">
                  <label htmlFor="f-where">Property location</label>
                  <input id="f-where" name="where" type="text" autoComplete="off" placeholder="Town or district" required aria-describedby="f-where-err" />
                  <p className="field__error" id="f-where-err" hidden>Write the town or district.</p>
                </div>
                <div className="field field--full">
                  <label htmlFor="f-message">What needs doing?</label>
                  <textarea id="f-message" name="message" placeholder="A short description of the job" required aria-describedby="f-message-err"></textarea>
                  <p className="field__error" id="f-message-err" hidden>Describe the job in a line or two.</p>
                </div>
                <div className="btn-row">
                  <button className="btn btn--primary" type="submit">Request a quote</button>
                </div>
                <p className="form__status" role="status" data-form-status></p>
                <p className="t-small form__note">No prices are shown here because the job details are needed first.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Request a plumbing quote</h2>
              <p>Tell us what the job is and where it is.</p>
            </div>
            <a className="btn btn--primary btn--xl" href="#quote">
              Request a quote<Arrow />
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">ProPlumb</a>
                <p className="footer__lede">Plumbing repairs, leaks and installations for homes and businesses.</p>
              </div>
              <div className="span-2 start-7 footer__col">
                <h3>Services</h3>
                <ul>
                  <li><a href="#services">Pipe repair</a></li>
                  <li><a href="#services">Drain cleaning</a></li>
                  <li><a href="#services">Water heaters</a></li>
                  <li><a href="#services">Bathrooms</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Work</h3>
                <ul>
                  <li><a href="#work">Plumbing work</a></li>
                  <li><a href="#process">Process</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Contact</h3>
                <ul>
                  <li><a href="#quote">Request a quote</a></li>
                  <li><a href="mailto:hello@proplumb.example">Email us</a></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 ProPlumb</span>
              <details className="credits">
                <summary>Photographs via Wikimedia Commons</summary>
                <p>
                  Copper water pipes by Santeri Viinamaki (CC BY-SA 4.0); boiler by Audetat (CC BY-SA 3.0);
                  bathroom renovation by marsupium photography (CC BY-SA 2.0); bathroom sink by Chris McKenna
                  (public domain); caliper by Rhetos (CC0); pipe wrench by Jayess (public domain); insulated
                  copper pipes by Achim Hering (CC BY 3.0). All via Wikimedia Commons.
                </p>
              </details>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
