import { useEffect, useRef, useState } from 'react';
import { AudioWaveform, Disc3, ExternalLink, ListChecks, Play } from 'lucide-react';
import Gallery from './Gallery.jsx';
import IdeaBoard from './IdeaBoard.jsx';
import SynthPad from './SynthPad.jsx';
import { projects } from '../data/content.js';

const icons = { synth: AudioWaveform, catalogo: Disc3, organizador: ListChecks };

function ProjectCard({ project, boardOpen, onToggle }) {
  const Icon = icons[project.id];
  return (
    <article className="panel project-card">
      <div className="project-icon">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h4>{project.title}</h4>
      <div className="project-block">
        <h5>Conceito e objetivo</h5>
        <p>{project.concept}</p>
      </div>
      <div className="project-block">
        <h5>O que aprendi</h5>
        <p>{project.learned}</p>
      </div>
      <div className="project-block">
        <h5>Tecnologias e ferramentas</h5>
        <ul className="chips">
          {project.stack.map((item) => (
            <li className="chip" key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="card-actions">
        {project.actions.map((action) => {
          if (action.kind === 'toggle') {
            return (
              <button
                key={action.label}
                type="button"
                className="btn btn-small"
                aria-expanded={boardOpen}
                aria-controls="painel-organizador"
                onClick={onToggle}
              >
                <ListChecks size={16} aria-hidden="true" />
                {boardOpen ? 'Fechar organizador' : action.label}
              </button>
            );
          }
          if (action.kind === 'external') {
            return (
              <a key={action.label} className="btn btn-small" href={action.href} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} aria-hidden="true" />
                {action.label}
              </a>
            );
          }
          return (
            <a key={action.label} className="btn btn-small btn-primary" href={action.href}>
              <Play size={16} aria-hidden="true" />
              {action.label}
            </a>
          );
        })}
      </div>
    </article>
  );
}

export default function Projects() {
  const [boardOpen, setBoardOpen] = useState(false);
  const boardRef = useRef(null);

  useEffect(() => {
    if (boardOpen && boardRef.current) {
      boardRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [boardOpen]);

  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Projetos e instrumentais</h2>
          <p>Três projetos em React, um laboratório de sons que você pode tocar agora e um catálogo visual dos instrumentais que venho estudando.</p>
        </div>

        <div className="block">
          <div className="block-head">
            <h3>Projetos em React</h3>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                boardOpen={boardOpen}
                onToggle={() => setBoardOpen((value) => !value)}
              />
            ))}
          </div>
          {boardOpen ? (
            <div id="painel-organizador" ref={boardRef} className="panel board-panel">
              <h4>Organizador de Ideias e Estudos</h4>
              <IdeaBoard />
            </div>
          ) : null}
        </div>

        <div className="block">
          <div className="block-head">
            <h3>Laboratório de sons</h3>
            <p>Os sons são gerados agora, no seu navegador, pela Web Audio API. Toque os pads de acordes ou o teclado e ajuste o timbre.</p>
          </div>
          <SynthPad />
        </div>

        <Gallery />
      </div>
    </section>
  );
}
