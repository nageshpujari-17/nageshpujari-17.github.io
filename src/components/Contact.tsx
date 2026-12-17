import { profile } from '../data/profile';

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a>
        </p>
        <div className="actions">
          <a className="btn solid" href={profile.linkedin}>
            LinkedIn
          </a>
          <a className="btn" href={profile.github}>
            GitHub
          </a>
          <a className="btn" href={profile.instagram}>
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
