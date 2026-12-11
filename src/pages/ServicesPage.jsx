import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/siteData';
import PageIntro from '../components/PageIntro';
import './ServicesPage.css';

export default function ServicesPage({ onNavigate }) {
  return (
    <div className="inner-page">
      <PageIntro label="Capabilities" title={'Built for<br/><em>big ideas.</em>'} copy="From concept to delivery, our team brings the strategy, craft, and production muscle to make your story move."/>
      <section className="services-page-list section-pad">
        {services.map((service, index) => (
          <a 
            className="services-page-row" 
            key={service.title} 
            href={service.link}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <span>0{index + 1}</span>
            <div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
            <ArrowUpRight size={22}/>
          </a>
        ))}
      </section>
      <section className="page-bottom-cta section-pad">
        <div className="eyebrow">Have a brief?</div>
        <h2>Bring us the<br/><em>rough idea.</em></h2>
        <button className="button primary" onClick={() => onNavigate('/contact')}>Talk to the team <ArrowUpRight size={18}/></button>
      </section>
    </div>
  );
}
