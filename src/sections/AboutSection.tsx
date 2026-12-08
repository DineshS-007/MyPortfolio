import React from 'react'
import { PORTFOLIO_DATA } from '../constants/portfolioData'
import AboutPhoto from '../assets/Dinesh.png'
import Bench from '../assets/Bench.png'

export const AboutSection: React.FC = () => {
  const { about } = PORTFOLIO_DATA

  return (
    <section className="about" id="about">
      <h2 className="about_note">{about.subtitle}</h2>

      <div className="about_body">
        <h2 className="about_lines">
          <span className="reveal">
            {about.line1.text}
            <mark className="mk mk-lime">{about.line1.mark}</mark>
          </span>
          <span className="reveal">
            {about.line2.text}
            <mark className="mk mk-mint">{about.line2.mark}</mark>
          </span>
          <span className="reveal">
            {about.line3.text}
            <mark className="mk mk-gold">{about.line3.mark}</mark>
          </span>
        </h2>

        <div className="about_content_grid">
          <p className="about_sub">{about.description}</p>
          <div className="about_scene">
            <div className="about_img">
              <img
                src={AboutPhoto}
                alt="Dinesh S"
                loading="eager"
              />
            </div>
            <div className="about_bench">
              <img
                src={Bench}
                alt=""
                aria-hidden="true"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
