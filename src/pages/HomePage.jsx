import React from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Check, Send, X } from 'lucide-react';
import { services, clientLogos, featuredVideos } from '../data/siteData';
import DraggableMarquee from '../components/DraggableMarquee';
import VideoCard from '../components/VideoCard';
import './HomePage.css';

function ShowreelPlayer() {
  return (
    <div className="hero-video-background" aria-hidden="true">
      <video
        className="hero-background-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        tabIndex={-1}
      >
        <source src="/showreel.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

export default function HomePage({ onNavigate, sent, setSent, submit }) {
  const [selectedService, setSelectedService] = React.useState(null);
  const serviceVideoCloseRef = React.useRef(null);
  const buildPhrases = [
    { prefix: 'We make', text: 'ad films' }, 
    { prefix: 'We make', text: 'campaigns' }, 
    { prefix: 'We make', text: 'stories' }, 
    { prefix: 'We are', text: 'TM Production' }
  ];
  
  const [phraseIndex, setPhraseIndex] = React.useState(0); 
  const [typedPhrase, setTypedPhrase] = React.useState(''); 
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    if (!selectedService) return undefined;

    const scrollY = window.scrollY;
    const previouslyFocusedElement = document.activeElement;
    const previousBodyStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow
    };
    const previousDocumentOverflow = document.documentElement.style.overflow;
    const closeOnEscape = event => {
      if (event.key === 'Escape') setSelectedService(null);
    };

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    serviceVideoCloseRef.current?.focus({ preventScroll: true });
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      Object.assign(document.body.style, previousBodyStyles);
      document.documentElement.style.overflow = previousDocumentOverflow;
      window.removeEventListener('keydown', closeOnEscape);
      window.requestAnimationFrame(() => {
        const previousScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, scrollY);
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
        if (previouslyFocusedElement instanceof HTMLElement) {
          previouslyFocusedElement.focus({ preventScroll: true });
        }
      });
    };
  }, [selectedService]);
  
  React.useEffect(() => { 
    const phrase = buildPhrases[phraseIndex].text; 
    const complete = typedPhrase === phrase; 
    const empty = typedPhrase === ''; 
    const delay = complete ? 1450 : empty && isDeleting ? 250 : isDeleting ? 48 : 92; 
    
    const timer = window.setTimeout(() => { 
      if (!isDeleting && !complete) {
        setTypedPhrase(phrase.slice(0, typedPhrase.length + 1));
      } else if (!isDeleting && complete) {
        setIsDeleting(true); 
      } else if (isDeleting && !empty) {
        setTypedPhrase(phrase.slice(0, typedPhrase.length - 1)); 
      } else { 
        setIsDeleting(false); 
        setPhraseIndex(index => (index + 1) % buildPhrases.length); 
      } 
    }, delay); 
    
    return () => window.clearTimeout(timer); 
  }, [phraseIndex, typedPhrase, isDeleting]);

  return (
    <>
      <section className="hero section-pad hero-with-video">
        <ShowreelPlayer />
        <div className="hero-copy">
          <h1>
            <span>{buildPhrases[phraseIndex].prefix}</span><br/>
            <em>
              <span className="typing-slot">
                <span className="typing-phrase">{typedPhrase}</span>
                <span className="typing-cursor" aria-hidden="true"/>
              </span>
            </em>
          </h1>
          <div className="hero-actions">
            <button className="button primary" onClick={() => onNavigate('/work')}>Explore our work <ArrowUpRight size={18}/></button>
          </div>
        </div>
      </section>

      <section className="client-marquee section-pad">
        <div className="client-marquee-heading">
          <div>
            <div className="eyebrow"><span className="dot"/> Trusted by</div>
            <h2>Built to be<br/><em>remembered.</em></h2>
          </div>
          <p>From purpose-led organisations to ambitious brands, we make the work people remember.</p>
        </div>
        
        <DraggableMarquee speed={1.5}>
          {clientLogos.map((client, i) => (
            <div className="client-card" key={`client-${client.name}-${i}`}>
              <img src={client.image} alt={client.name} />
              <span className="client-card-name">{client.name}</span>
            </div>
          ))}
        </DraggableMarquee>
      </section>

      <section className="testimonials section-pad">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="dot"/> Film &amp; Video</div>
            <h2>Stories in<br/><em>motion.</em></h2>
          </div>
          <p>From high-impact commercials to campus films, we make the work people remember.</p>
        </div>
        <div className="testimonial-video-grid">
          {featuredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section id="services" className="services services-card-layout section-pad">
        <div className="services-intro">
          <div className="eyebrow">What we do</div>
          <h2>Everything<br/>your story<br/><em>needs.</em></h2>
        </div>
        <div className="service-list service-card-grid">
          {services.map((service) => (
            <a 
              className="service-card" 
              key={service.title} 
              href={service.link} 
              target="_blank" 
              rel="noreferrer"
              onClick={event => {
                if (!service.videoId) return;
                event.preventDefault();
                setSelectedService(service);
              }}
            >
              <div className="service-card-top">
                <ArrowUpRight size={20}/>
              </div>
              <div className="service-card-bottom">
                <h3>{service.title}</h3>
                <p className="service-card-description">{service.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" className="contact section-pad">
        <div className="contact-heading">
          <div className="eyebrow">Have a story in mind?</div>
          <h2>Let's make<br/><em>something matter.</em></h2>
          <p>Tell us a little about what you're building. We’ll bring the coffee and the first ideas.</p>
          <div className="contact-details">
            <a href="mailto:team@tmproduction.in">team@tmproduction.in</a>
            <span>+91 79824 21772</span>
          </div>
        </div>
        <form onSubmit={submit} className="contact-form">
          {sent ? (
            <div className="success">
              <div className="success-icon"><Check/></div>
              <h3>Message received.</h3>
              <p>We'll be in touch soon with a few first thoughts.</p>
              <button type="button" className="arrow-link" onClick={() => setSent(false)}>
                Send another <ArrowUpRight size={17}/>
              </button>
            </div>
          ) : (
            <>
              <label>Name<input required placeholder="Your name" /></label>
              <label>Email<input required type="email" placeholder="you@company.com" /></label>
              <label>What are we making?<textarea required placeholder="A campaign, a film, a whole new world..." rows="4"/></label>
              <button className="button primary submit" type="submit">
                Send enquiry <Send size={16}/>
              </button>
            </>
          )}
        </form>
      </section>

      {selectedService && createPortal((
        <div
          className="service-video-overlay"
          onClick={event => {
            if (event.target === event.currentTarget) setSelectedService(null);
          }}
        >
          <section
            className="service-video-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-video-title"
          >
            <div className="service-video-dialog-header">
              <h2 id="service-video-title">{selectedService.title}</h2>
              <button
                type="button"
                className="service-video-close"
                aria-label="Close video"
                onClick={() => setSelectedService(null)}
                ref={serviceVideoCloseRef}
              >
                <X size={20} />
              </button>
            </div>
            <div className="service-video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${selectedService.videoId}?autoplay=1&rel=0&playsinline=1&cc_load_policy=0`}
                title={`${selectedService.title} video`}
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </section>
        </div>
      ), document.body)}
    </>
  );
}
