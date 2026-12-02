import { useState } from 'react';
import {
  Compass,
  ExternalLink,
  Eye,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { GitHubIcon } from './TechIcons';
import './Projects.css';

function ProjectVisualPreview({ type, title }) {
  if (type === 'travelogix') {
    return (
      <div className="project-preview project-preview--travelogix" aria-hidden="true">
        <div className="project-preview__topbar">
          <div className="project-preview__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="project-preview__url">travelogix.booking / explore</span>
        </div>
        <div className="project-preview__body">
          <div className="travel-mock__hero">
            <span className="travel-mock__badge">
              <Compass size={12} />
              CURATED ESCAPES
            </span>
            <p className="travel-mock__headline">Discover &amp; Book Seamless Journeys</p>
            <div className="travel-mock__searchbar">
              <span>
                <MapPin size={12} /> Destination
              </span>
              <span>Dates</span>
              <span className="travel-mock__searchbtn">Book Now</span>
            </div>
          </div>
          <div className="travel-mock__cards">
            <div className="travel-mock__mini">
              <span className="travel-mock__tag">PACKAGE 01</span>
              <strong>Mountain Retreat</strong>
              <small>PHP • MySQL Verified</small>
            </div>
            <div className="travel-mock__mini">
              <span className="travel-mock__tag">PACKAGE 02</span>
              <strong>Coastal Expedition</strong>
              <small>Instant Reservation</small>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'vision') {
    return (
      <div className="project-preview project-preview--generic" aria-hidden="true">
        <div className="project-preview__topbar">
          <div className="project-preview__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="project-preview__url">face-reaction.py • ONNX</span>
        </div>
        <div className="project-preview__grid-lines">
          <div className="generic-mock__bar generic-mock__bar--wide">
            <span className="generic-mock__label">YuNet Face Box • FERPlus + ViT Active</span>
          </div>
          <div className="generic-mock__row">
            <div className="generic-mock__tile">
              <small>PIPELINE</small>
              <strong>98.4% Conf</strong>
            </div>
            <div className="generic-mock__tile">
              <small>RUNTIME</small>
              <strong>Real-Time FPS</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'timetable') {
    return (
      <div className="project-preview project-preview--generic" aria-hidden="true">
        <div className="project-preview__topbar">
          <div className="project-preview__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="project-preview__url">klu-timetable.ext</span>
        </div>
        <div className="project-preview__grid-lines">
          <div className="generic-mock__bar generic-mock__bar--wide">
            <span className="generic-mock__label">KLU ERP Sync • Attendance Overview</span>
          </div>
          <div className="generic-mock__row">
            <div className="generic-mock__tile">
              <small>ATTENDANCE</small>
              <strong>Unified View</strong>
            </div>
            <div className="generic-mock__tile">
              <small>SCHEDULE</small>
              <strong>Daily Slots</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview project-preview--generic" aria-hidden="true">
      <div className="project-preview__topbar">
        <div className="project-preview__dots">
          <span />
          <span />
          <span />
        </div>
        <span className="project-preview__url">{title.toLowerCase().replace(/\s+/g, '-')}.app</span>
      </div>
      <div className="project-preview__grid-lines">
        <div className="generic-mock__bar generic-mock__bar--wide">
          <span className="generic-mock__label">{title} Module</span>
        </div>
        <div className="generic-mock__row">
          <div className="generic-mock__tile">
            <small>STATUS</small>
            <strong>Production UI</strong>
          </div>
          <div className="generic-mock__tile">
            <small>ARCH</small>
            <strong>Modular Build</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">SELECTED WORKS</span>
          <h2 className="section-title">
            PROJECTS<span className="dot">.</span>
          </h2>
          <p className="section-subtitle">
            Featured full-stack travel platform <strong>Travelogix</strong> alongside real-world
            AI, computer vision, and university utility builds.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS_DATA.map((project, index) => (
            <article
              key={project.id}
              className={`glass-card project-card reveal ${
                project.featured ? 'project-card--featured' : ''
              } reveal-delay-${Math.min(index + 1, 3)}`}
              onPointerMove={handleCardPointerMove}
            >
              <div className="project-card__spotlight" aria-hidden="true" />

              <div className="project-card__visual-col">
                <ProjectVisualPreview type={project.previewType} title={project.title} />
              </div>

              <div className="project-card__body">
                <div className="project-card__meta-row">
                  <span className="project-card__category">
                    {project.featured && <Sparkles size={12} />}
                    {project.category}
                  </span>
                  <span className="project-card__num">{project.number}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__subtitle">{project.subtitle}</p>
                <p className="project-card__desc">{project.description}</p>

                {project.featured && (
                  <ul className="project-card__highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="project-card__tech">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="project-card__badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="btn-primary project-card__btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Eye size={15} />
                    <span>LIVE PREVIEW</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary project-card__btn"
                    title="Editable GitHub repository placeholder in src/data/portfolioData.js"
                  >
                    <GitHubIcon size={15} />
                    <span>GITHUB</span>
                  </a>

                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card__ext-link"
                    aria-label={`Open ${project.title} live demo URL`}
                    title="Editable Live Demo placeholder in src/data/portfolioData.js"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="glass-card project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal__header">
              <div>
                <span className="project-card__category">{selectedProject.category}</span>
                <h3 id="project-modal-title" className="project-modal__title">
                  {selectedProject.title} — {selectedProject.subtitle}
                </h3>
              </div>
              <button
                type="button"
                className="project-modal__close"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <ProjectVisualPreview type={selectedProject.previewType} title={selectedProject.title} />

            <p className="project-modal__desc">{selectedProject.description}</p>

            <div className="project-modal__highlights">
              <h4>KEY IMPLEMENTATION HIGHLIGHTS</h4>
              <ul>
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="project-card__tech">
              {selectedProject.techStack.map((tech) => (
                <span key={tech} className="project-card__badge">
                  {tech}
                </span>
              ))}
            </div>

            {selectedProject.isPlaceholderLinks && (
              <p className="project-modal__note">
                Placeholder URLs active — update <code>githubUrl</code> and <code>liveDemoUrl</code>{' '}
                inside <code>src/data/portfolioData.js</code> with your live links.
              </p>
            )}

            <div className="project-modal__footer">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <GitHubIcon size={15} />
                <span>GITHUB REPO</span>
              </a>
              <a
                href={selectedProject.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={15} />
                <span>OPEN LIVE DEMO</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
