import React from 'react';
import { Check, Send } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import './ContactPage.css';

export default function ContactPage() {
  const [sent, setSent] = React.useState(false);
  return <div className="inner-page"><PageIntro label="Contact" title={'Let\'s make<br/><em>something matter.</em>'} copy="Tell us a little about what you're building. We’ll bring the coffee and the first ideas."/><section className="contact contact-page section-pad"><div className="contact-heading"><div className="eyebrow">Start a conversation</div><p>Whether you have a fully formed brief or just the first spark, we’d love to hear it.</p><div className="contact-details"><a href="mailto:team@tmproduction.in">team@tmproduction.in</a><span>+91 79824 21772</span><span>Main Street, Lajpat Nagar, New Delhi</span></div></div><form onSubmit={event => { event.preventDefault(); setSent(true); }} className="contact-form">{sent ? <div className="success"><div className="success-icon"><Check/></div><h3>Message received.</h3><p>We'll be in touch soon with a few first thoughts.</p></div> : <><label>Name<input required placeholder="Your name" /></label><label>Email<input required type="email" placeholder="you@company.com" /></label><label>What are we making?<textarea required placeholder="A campaign, a film, a whole new world..." rows="4"/><button className="button primary submit" type="submit">Send enquiry <Send size={16}/></button></label></>}</form></section></div>;
}
