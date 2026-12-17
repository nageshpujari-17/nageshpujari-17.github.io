import type { Point } from '../data/featured';

interface Props {
  points: Point[];
  twoColumns?: boolean;
}

export function PointGrid({ points, twoColumns }: Props) {
  return (
    <div className={twoColumns ? 'work two' : 'work'}>
      {points.map(({ title, text }) => (
        <div key={title}>
          <h4>{title}</h4>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
