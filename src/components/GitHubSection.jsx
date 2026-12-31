import { ExternalLink, GitPullRequest, FolderGit2, Star } from 'lucide-react';
import { CONTACT_DATA, PROJECTS_DATA } from '../data/portfolioData';
import { GitHubIcon } from './TechIcons';
import './GitHubSection.css';

const GITHUB_HIGHLIGHTS = [
  {
    icon: GitPullRequest,
    value: '28+',
    label: 'Merged Open-Source PRs',
    detail: 'Across 8 repositories including automation agents & developer tooling.',
  },
  {
    icon: FolderGit2,
    value: `${PROJECTS_DATA.length}+`,
    label: 'Featured Public Projects',
    detail: 'Full-stack web apps, RAG systems, API security tools, and browser extensions.',
  },
  {
    icon: Star,
    value: 'Active',
    label: 'Daily Builder',
    detail: 'Continuously shipping in Python, TypeScript, JavaScript, React, and FastAPI.',
  },
];

export default function GitHubSection() {
  return (
    <section id="github" className="section github-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">OPEN SOURCE &amp; CODE</span>
          <h2 className="section-title">
            GITHUB<span className="dot">.</span>
          </h2>
          <p className="section-subtitle">
            Explore all my repositories, open-source pull requests, and live builds directly on GitHub.
          </p>
        </div>

        <div className="github-grid">
          {GITHUB_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="glass-card github-stat-card reveal">
                <span className="github-stat-card__icon">
                  <Icon size={20} />
                </span>
                <strong className="github-stat-card__value">{item.value}</strong>
                <span className="github-stat-card__label">{item.label}</span>
                <p className="github-stat-card__detail">{item.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="glass-card github-cta-card reveal">
          <div className="github-cta-card__info">
            <span className="github-cta-card__badge">
              <GitHubIcon size={18} />
              <span>@{CONTACT_DATA.githubLabel.replace('github.com/', '')}</span>
            </span>
            <h3 className="github-cta-card__title">View Full Repository Collection</h3>
            <p className="github-cta-card__desc">
              Every project card above links straight to its source repository on GitHub.
            </p>
          </div>
          <div className="github-cta-card__actions">
            <a
              href={CONTACT_DATA.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <GitHubIcon size={16} />
              <span>VISIT GITHUB</span>
              <ExternalLink size={14} />
            </a>
            <a
              href="https://github.com/search?q=author%3Amratulsingh09+is%3Apr+is%3Amerged&type=pullrequests"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <GitPullRequest size={16} />
              <span>MERGED PRs</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
