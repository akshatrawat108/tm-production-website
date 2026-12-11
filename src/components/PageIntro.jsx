import React from 'react';
import './PageIntro.css';

export default function PageIntro({ label, title, copy }) {
  return <section className="page-intro section-pad"><div className="eyebrow"><span className="dot"/> {label}</div><h1 dangerouslySetInnerHTML={{ __html: title }} /><p>{copy}</p></section>;
}
