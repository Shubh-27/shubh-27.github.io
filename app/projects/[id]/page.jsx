import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import BackToTop from '@/components/ui/BackToTop';
import {
  baseUrl,
  getAllProjects,
  getProjectById,
  siteContent,
  siteMetadata,
} from '@/lib/content';

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    id: project.id,
  }));
}

export function generateMetadata({ params }) {
  const project = getProjectById(params.id);
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  const pageUrl = `${baseUrl}projects/${project.id}/`;
  const shouldIndex = Boolean(project.isPersonal);

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: pageUrl,
    },
    robots: shouldIndex
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title: `${project.title} — Shubh Thakkar`,
      description: project.summary,
      url: pageUrl,
      siteName: siteMetadata.openGraph.siteName,
      locale: siteMetadata.openGraph.locale,
      type: 'article',
      images: siteMetadata.openGraph.images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Shubh Thakkar`,
      description: project.summary,
      images: siteMetadata.twitter.images,
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const project = getProjectById(params.id);

  if (!project) {
    notFound();
  }

  const softwareJsonLd = project.isPersonal
    ? {
        '@context': 'https://schema.org',
        '@type': ['SoftwareApplication', 'SoftwareSourceCode'],
        name: project.title,
        description: project.summary,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Windows, macOS, Web',
        url: `${baseUrl}projects/${project.id}/`,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
        author: {
          '@type': 'Person',
          name: 'Shubh Thakkar',
          url: baseUrl,
        },
      }
    : null;

  return (
    <>
      {softwareJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
      )}
      <Header brand={siteContent.brand} />
      <main id="main-content" className="wrap project-detail-page">
        <nav className="project-breadcrumb" aria-label="Breadcrumb">
          <Link href="/#featured-projects" className="project-back-link">
            ← Back to projects
          </Link>
        </nav>

        <article className="project-detail-article">
          <header className="project-detail-header">
            <div className="project-detail-meta">
              {project.confidentiality && (
                <span className="confidential-tag">{project.confidentiality}</span>
              )}
              {project.category && (
                <span className="category-tag">{project.category}</span>
              )}
              {project.testMetric && (
                <span className="badge-test-metric">{project.testMetric}</span>
              )}
            </div>

            <div className="project-detail-title-row">
              <div>
                <h1 className="project-detail-title">{project.title}</h1>
                {project.domain && (
                  <p className="project-detail-domain">{project.domain}</p>
                )}
              </div>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-github-external"
                  aria-label={`View on GitHub: ${project.title} repository`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  View on GitHub ↗
                </a>
              )}
            </div>

            {project.role && (
              <div className="project-detail-role-box">
                <div className="role-label">Engineering Role & Scope:</div>
                <div className="role-value">{project.role}</div>
              </div>
            )}
          </header>

          <div className="project-detail-body">
            {project.summary && (
              <section className="project-detail-section">
                <h2>System Summary</h2>
                <p>{project.summary}</p>
              </section>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <section className="project-detail-section">
                <h2>Key Highlights</h2>
                <div className="personal-highlights-grid">
                  {project.highlights.map((item, idx) => (
                    <div className="personal-highlight-item" key={idx}>
                      <strong>{item.label}</strong> {item.text}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <section className="project-detail-section">
                <h2>Tech Stack</h2>
                <div className="tech-stack-pills">
                  {project.technologies.map((tech, idx) => (
                    <span className="tech-pill" key={idx}>
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {project.ownership && project.ownership.length > 0 && (
              <section className="project-detail-section">
                <h2>Direct Ownership & Responsibilities</h2>
                <ul className="project-detail-list">
                  {project.ownership.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.architecture && (
              <section className="project-detail-section">
                <h2>Architecture Overview</h2>
                <p>{project.architecture}</p>
              </section>
            )}

            {project.challenges && (
              <section className="project-detail-section">
                <h2>Engineering Challenges</h2>
                <p>{project.challenges}</p>
              </section>
            )}

            {project.outcomes && (
              <section className="project-detail-section">
                <h2>Outcomes & Production Impact</h2>
                <p>{project.outcomes}</p>
              </section>
            )}

            {project.technicalNotes && (
              <section className="project-detail-section project-detail-notes-box">
                <h2>Technical Notes & Optimization</h2>
                <p>{project.technicalNotes}</p>
              </section>
            )}
          </div>

          <footer className="project-detail-footer">
            <Link href="/#featured-projects" className="btn btn-secondary">
              ← Back to projects
            </Link>
          </footer>
        </article>
      </main>
      <Footer footer={siteContent.footer} />
      <BackToTop />
    </>
  );
}
