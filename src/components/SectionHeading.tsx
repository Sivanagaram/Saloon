import './SectionHeading.css';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: 'light' | 'dark';
  align?: 'center' | 'left';
}

export function SectionHeading({ eyebrow, title, intro, tone = 'light', align = 'center' }: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${tone} section-heading--${align}`}>
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h2 className="section-heading__title">{title}</h2>
      <span className="section-heading__rule" aria-hidden="true" />
      {intro && <p className="section-heading__intro">{intro}</p>}
    </header>
  );
}
