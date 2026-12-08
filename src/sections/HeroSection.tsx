import type { FC } from 'react'
import { PORTFOLIO_DATA } from '../constants/portfolioData'
import { Pill } from '../components/Pill'
import heroPhoto from '../assets/hero-portrait.jpg'
import Resume from '../../public/Dinesh S.pdf'
import { TiSocialLinkedin } from 'react-icons/ti'
import { FaGithub } from 'react-icons/fa6'

export const HeroSection: FC = () => {
  const { meta } = PORTFOLIO_DATA

  return (
    <section className="hero" id="top">
      {/* <div className="hero_meta">
        <span>{meta.roleTag}</span>
        <span>{meta.location}</span>
        <span>{meta.experienceBadge}</span>
      </div> */}
      <h1 className='lg:text-[48px] text-[24px]'>Hey, I'm <span className='bg-[#090a05] text-[#d1e030] !pr-[8px] !pl-[8px]'>Dinesh.</span></h1>

      <h1 className="hero_word">
        <span className="hero_line hero_line--left">{meta.heroLine1}</span>
        <span className="hero_line hero_line--right">{meta.heroLine2}</span>
      </h1>

      <div className="hero_circle" aria-hidden="true">
        <span className='hero_line hero_line--left'>{meta.circleBadge}</span>
      </div>

      <figure className="hero_photo reveal" data-reveal="right">
        <img
          src={heroPhoto}
          alt="Dinesh S"
          loading="eager"
        />
        <figcaption>{meta.heroCaption}</figcaption>
      </figure>

      <div className="hero_cta">
        <Pill href="#projects" variant="lime" size="big">
          View projects
        </Pill>
        <Pill href={Resume} external variant="ghost" size="big" showArrow={false}>
          View Resume
        </Pill>
        <div className="hero_socials">
          <a
            href={meta.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="hero_social"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <TiSocialLinkedin size={26} aria-hidden="true" />
          </a>
          <a
            href={meta.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero_social"
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub size={22} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
