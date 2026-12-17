import { orbitTools, profile } from '../data/profile';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <h1>{profile.name}</h1>
          <p className="title">
            AI engineer and <span className="nowrap">full-stack</span> developer
          </p>
          <p className="lede">{profile.intro}</p>
          <div className="actions">
            <a className="btn solid" href="#projects">
              See projects
            </a>
            <a className="btn" href={profile.resume}>
              Resume
            </a>
            <a className="btn" href={profile.github}>
              GitHub
            </a>
            <a className="btn" href={profile.linkedin}>
              LinkedIn
            </a>
          </div>
        </div>
        <div className="orbit">
          <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="50" opacity=".35" />
            <circle className="spin" cx="50" cy="50" r="43.5" strokeDasharray="1 4" />
          </svg>
          <div className="photo">
            <img
              src="images/portrait.webp"
              width="800"
              height="800"
              alt={`Portrait of ${profile.name} in a navy blazer and white shirt`}
            />
          </div>
          <ul aria-label="Main tools">
            {orbitTools.map(({ name, left, top }) => (
              <li key={name} style={{ left, top }}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
