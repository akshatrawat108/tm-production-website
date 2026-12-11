import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { team } from '../data/siteData';
import './AboutPage.css';

export default function AboutPage({ onNavigate }) {
  // Assuming Tatsam is the first team member in siteData.js
  const founder = team[0];
  const restOfTeam = team.slice(1);

  return (
    <div className="about-page">
      <section className="about-hero section-pad">
        <div className="eyebrow">
          <span className="dot" /> About TM Production
        </div>
        <h1>
          Good stories are<br />
          <em>made together.</em>
        </h1>
        <p>
          We are a Delhi-based production house creating films, campaigns, and visual worlds for people and brands with something meaningful to say.
        </p>
      </section>

      <section className="about-story about-story-recreated section-pad">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85"
            alt="TM Production team collaborating around a table"
          />
        </div>
        <div className="story-copy">
          <div className="eyebrow">
            <span className="dot" /> Our purpose
          </div>
          <h2>
            Empowering Brands to<br />
            <em>Reach Their Targets</em>
          </h2>
          <p>
            TM Production is a “one-stop solution” wherein you can find most of the services in just one place. Our team is a group of experts in photography, cinematography, videography, motion graphics, scripting, editing, and animation.
          </p>
          <p>
            Meanwhile, we understand the necessity of marketing. So, we portray one’s brand through storytelling in order to make it fascinating for the audience. Also, we believe in not just providing services to our clients, but also building good relations with them. This makes our clients more comfortable and we are always open to take their suggestions.
          </p>
          <p>
            After all, providing the best service as per our client’s requirements is our ultimate aim.
          </p>
          <div className="story-values">
            <div>
              <h3>Our Vision</h3>
              <p>
                Empowering businesses, Organization & brands to thrive through innovative, impactful, and tailored media production services.
              </p>
            </div>
            <div>
              <h3>Our Mission</h3>
              <ul>
                <li>Create impactful digital media</li>
                <li>Foster authentic audience engagement</li>
                <li>Deliver measurable growth consistently</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values section-pad">
        <div className="values-header">
          <div className="eyebrow">How we work</div>
          <h2>
            Craft with<br />
            <em>character.</em>
          </h2>
        </div>
        <div className="value-list-modern">
          <div className="value-item-modern">
            <span className="value-number">01</span>
            <div className="value-text">
              <h3>Start with why</h3>
              <p>We find the human truth before we reach for the camera.</p>
            </div>
          </div>
          <div className="value-item-modern">
            <span className="value-number">02</span>
            <div className="value-text">
              <h3>Make it matter</h3>
              <p>Beautiful is the baseline. Every frame has a job to do.</p>
            </div>
          </div>
          <div className="value-item-modern">
            <span className="value-number">03</span>
            <div className="value-text">
              <h3>Stay curious</h3>
              <p>We keep learning, experimenting, and making room for surprise.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="team-recreated section-pad">
        <div className="section-heading">
          <div>
            <div className="eyebrow">The people</div>
            <h2>
              Small team.<br />
              <em>Big energy.</em>
            </h2>
          </div>
          <p>
            Direct access to the people shaping your project, from first brief to final frame.
          </p>
        </div>

        {/* Founder Spotlight on Background */}
        <div className="founder-hero-spotlight">
          <div className="founder-image-wrap">
            <img src={founder.image} alt={founder.name} className="founder-stretch-img" />
            <div className="founder-stamp">
              <span>FOUNDER &amp; DIRECTOR</span>
              <strong>TM PRODUCTION</strong>
            </div>
          </div>

          <div className="founder-story-direct">
            <div className="eyebrow"><span className="dot"/> Vision &amp; Leadership</div>
            <h3>{founder.name}</h3>
            <span className="founder-role-tag">{founder.role}</span>
            
            <p className="founder-lead-quote">
              "Every frame is a choice. We don't just point cameras at things—we find the emotional truth that makes a brand unforgettable."
            </p>

            <p>
              Tatsam founded TM Production with a conviction that stories told with genuine craft and emotional truth can redefine how people perceive a brand. Starting from grassroots film projects and evolving into full-scale commercial productions, he has directed visual campaigns across Delhi, Mumbai, and nationwide.
            </p>

            <p>
              For Tatsam, direction is not just about technical finesse with lenses and lighting—it is about finding the human pulse inside every brief. Whether creating cinematic promotional films for luxury brands, high-stakes campus tours, or large-scale sporting championships like the BWF World Tour, his vision bridges bold creative storytelling with tangible audience impact.
            </p>

            <div className="founder-meta-strip">
              <div className="meta-item">
                <span className="meta-number">100+</span>
                <span className="meta-label">Films &amp; Shoots Directed</span>
              </div>
              <div className="meta-item">
                <span className="meta-number">30+</span>
                <span className="meta-label">Brand &amp; Institutional Partners</span>
              </div>
              <div className="meta-item">
                <span className="meta-number">Pan-India</span>
                <span className="meta-label">Production Footprint</span>
              </div>
            </div>

            {founder.instagram && (
              <a
                href={founder.instagram}
                target="_blank"
                rel="noreferrer"
                className="arrow-link founder-social-link"
              >
                Follow Tatsam's journey <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Team Collective on Background */}
        <div className="team-collective-showcase">
          <div className="collective-heading">
            <div className="eyebrow">Creative Collective</div>
            <h3>Makers, thinkers &amp; operators</h3>
          </div>

          <div className="team-members-stream">
            {restOfTeam.map((member) => (
              <div key={member.name} className="team-member-stream-item">
                <div className="member-portrait-frame">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-details-direct">
                  <span className="member-role-badge">{member.role}</span>
                  <h4>{member.name}</h4>
                  <p>{member.bio}</p>
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link member-ig"
                    >
                      Connect on Instagram <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta-modern section-pad">
        <div className="cta-content">
          <div className="eyebrow">Ready when you are</div>
          <h2>
            Have a story<br />
            <em>worth making?</em>
          </h2>
          <p>Let's collaborate to build something meaningful and impactful.</p>
          <button className="button primary" onClick={() => onNavigate('/#contact')}>
            Start a conversation <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
