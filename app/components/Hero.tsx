import Image from "next/image";

export function Hero() {
  return (
    <section className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span /> Available for opportunities</p>
        <h1 id="hero-title">
          Building digital
          <br />
          experiences that <em>feel alive.</em>
        </h1>
        <p className="hero-bio">
          Aspiring full-stack developer learning to build web and mobile
          apps with Next.js, TypeScript and Expo.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <span aria-hidden="true">↓</span>
          </a>
          <a
            className="button button-secondary"
            href="https://github.com/mdmasum-rana"
            target="_blank"
            rel="noreferrer"
          >
            GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span />
          Scroll to explore
        </div>
      </div>

      <div className="hero-art" aria-label="Abstract developer illustration">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="portrait-card">
          <div className="portrait-glow" />
          <Image
            className="portrait-image"
            src="https://github.com/mdmasum-rana.png"
            alt="MASUM"
            width={238}
            height={238}
            priority
          />
          <div className="code-chip code-chip-one">&lt;/&gt;</div>
          <div className="code-chip code-chip-two">TS</div>
        </div>
      </div>
    </section>
  );
}
