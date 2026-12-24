import FadeIn from './FadeIn';
import IMAGES from '../data/images';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-section__inner">
        <FadeIn>
          <div className="about-section__content">
            {IMAGES.shellie && (
              <div className="about-section__photo-wrap">
                <div className="about-section__photo">
                  <img src={IMAGES.shellie} alt="Shellie" />
                </div>
              </div>
            )}
            <div className="about-section__text">
              <span className="about-section__label">Our Founder</span>
              <h2 className="about-section__name">Shellie</h2>
              <p className="about-section__credentials">
                Founder &amp; President
              </p>
              <p className="about-section__bio">
                Shellie is a nurse practitioner who started Iconis Bioceuticals to create formulations
                that address specific needs of our customers.
              </p>
              <p className="about-section__bio">
                She is passionate about researching natural options that help people feel and appear
                more healthy and confident, so they can <em>Live Free. Live Confident. Live Now.</em>
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="about-section__usa-banner">
            <img src={IMAGES.madeInUSA} alt="Made in USA" className="about-section__usa-image" />
            <div>
              <h4 className="about-section__usa-title">Manufactured in the U.S.A.</h4>
              <p className="about-section__usa-desc">
                All products are made in a Certified Facility (CGMF) in compliance with NSF/ANSI Standard 173,
                Section 8. GMP requirements enforced by the US FDA under Title 21 CFR.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
