import { Code, Music2 } from 'lucide-react';
import { bioParagraphs, devGroups, musicGroups } from '../data/content.js';

function SkillPanel({ icon: Icon, title, groups, tone }) {
  return (
    <article className={`panel panel-${tone}`}>
      <div className="panel-head">
        <Icon size={22} aria-hidden="true" />
        <h3>{title}</h3>
      </div>
      {groups.map((group) => (
        <div className="chip-group" key={group.title}>
          <h4>{group.title}</h4>
          <ul className="chips">
            {group.items.map((item) => (
              <li className="chip" key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Sobre mim e habilidades</h2>
          <p>Duas formas de construir: uma que se ouve e outra que se usa.</p>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            {bioParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="skills-stack">
            <SkillPanel icon={Music2} title="Produção Musical & Instrumentos" groups={musicGroups} tone="music" />
            <SkillPanel icon={Code} title="Desenvolvimento & TI" groups={devGroups} tone="dev" />
          </div>
        </div>
      </div>
    </section>
  );
}
