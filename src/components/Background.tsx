import { background } from '../data/background';

export function Background() {
  return (
    <section className="band" id="experience">
      <div className="wrap">
        <h2>Experience and education</h2>
        {background.map(({ title, entries }) => (
          <div className="group" key={title}>
            <h3>{title}</h3>
            <div>
              {entries.map((entry) => (
                <div className="entry" key={entry.title}>
                  <strong>{entry.title}</strong>
                  {entry.when && <span className="when">{entry.when}</span>}
                  {entry.text && <p>{entry.text}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
