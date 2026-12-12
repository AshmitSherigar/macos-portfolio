import { ChevronRight, Database, ExternalLink, Folder, Maximize2, Mountain } from 'lucide-react';
import { locations } from '../constants';
import { WindowControls } from '../components';
import useWindowStore from '../store/window';

const projects = locations.work.children.filter((item) => item.kind === 'folder');

const projectFiles = (project) => ({
  overview: project.children.find((file) => file.fileType === 'txt' && file.name !== 'Tech Stack.txt'),
  stack: project.children.find((file) => file.name === 'Tech Stack.txt')?.description ?? [],
  image: project.children.find((file) => file.fileType === 'img'),
});

const ProjectImage = ({ image, describe = false, style, thumbnailUrl }) => (
  <span className={[`project-image`, style, !describe && 'project-thumbnail', thumbnailUrl && 'has-mark'].filter(Boolean).join(' ')}>
    {style === 'antdb' ? <Database aria-hidden="true" /> : style === 'atlas' ? <Mountain aria-hidden="true" /> : <Folder aria-hidden="true" />}
    {(thumbnailUrl || (image && (style !== 'atlas' || describe))) && <img src={thumbnailUrl ?? image.imageUrl} alt={describe ? image.name.replace(/\.[^.]+$/, '').replaceAll('-', ' ') + ' project preview' : ''} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} />}
  </span>
);

export const Projects = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  return (
    <>
      <div id="window-header"><WindowControls target="projects" /><h2>Projects</h2></div>
      <div className="projects-scroll">
        <h1 className="project-mobile-copy project-grid-title">Projects</h1>
        <div className="project-list">
          {projects.map((project) => {
            const { overview, image, stack } = projectFiles(project);
            const technologies = project.previewStack ?? stack.slice(0, 3).map((item) => item.split(' — ')[0]);
            return (
              <button className="project-row" key={project.id} onClick={() => openWindow('projectdetail', project.id)} type="button">
                <span className="project-brand-panel" data-brand={project.thumbnailStyle ?? 'notakto'}>
                  <ProjectImage image={image} style={project.thumbnailStyle} thumbnailUrl={project.thumbnailUrl} />
                </span>
                <span className="project-row-copy">
                  <strong><span className="project-desktop-copy">{project.name}</span><span className="project-mobile-copy">{project.displayName ?? project.name}</span></strong>
                  {project.role && <small className="project-list-role">{project.role}</small>}
                  <span className="project-desktop-copy">{project.summary ?? overview?.description?.[0]}</span>
                  <span className="project-mobile-copy project-card-descriptor">{project.cardDescriptor ?? project.mobileSummary}</span>
                  <small className="project-list-technologies">
                    {technologies.map((technology, index) => (
                      <span key={technology}>{index > 0 ? ' · ' : ''}{technology}</span>
                    ))}
                  </small>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

const ProjectSections = ({ project, skip, skipStack = false }) => (
  <>
    {project.children.filter((file) => file !== skip && !(skipStack && file.name === 'Tech Stack.txt')).map((file) => {
      if (file.kind === 'folder') {
        return <section key={file.id}><h2>{file.name}</h2><ProjectSections project={file} /></section>;
      }
      if (file.fileType !== 'txt') return null;
      return (
        <section key={file.id}>
          <h3>{file.name === 'Tech Stack.txt' ? 'Technologies' : file.subtitle || 'Overview'}</h3>
          {file.name === 'Tech Stack.txt'
            ? <ul>{file.description.map((item) => <li key={item}>{item}</li>)}</ul>
            : file.description.map((item) => <p key={item}>{item}</p>)}
        </section>
      );
    })}
  </>
);

export const ProjectDetail = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const id = useWindowStore((state) => state.windows.projectdetail.data);
  const project = projects.find((item) => item.id === id);
  if (!project) return null;
  const { image, overview, stack } = projectFiles(project);
  return (
    <>
      <div id="window-header"><WindowControls target="projectdetail" /><h2>Project details</h2></div>
      <article className="projects-scroll" key={id}>
        <header className="project-editorial-header">
          <ProjectImage image={image} style={project.thumbnailStyle} thumbnailUrl={project.thumbnailUrl} />
          <div>
            <h1><span className="project-desktop-copy">{project.name}</span><span className="project-mobile-copy">{project.displayName ?? project.name}</span></h1>
            {project.role && <p className="project-role">{project.role}</p>}
            {project.projectNote && <p className="project-role project-mobile-copy">{project.projectNote}</p>}
          </div>
        </header>
        {overview?.description?.[0] && <p className="project-lead">
          <span className="project-desktop-copy">{overview.description[0]}</span>
          <span className="project-mobile-copy">{project.mobileSummary ?? overview.description[0]}</span>
        </p>}
        <div className="project-links">
          {project.children.filter((file) => file.href).map((file) => {
            const repository = new URL(file.href).hostname === 'github.com';
            return (
              <a
                key={file.id}
                href={file.href}
                className={repository ? 'project-repository-link' : 'project-website-link'}
                data-primary={file.actionLabel ? '' : undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="project-desktop-copy">{file.actionLabel ?? (repository ? 'GitHub Repository' : 'Visit Website')}</span>
                <span className="project-mobile-copy">{repository ? 'GitHub' : 'View Live'}</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            );
          })}
        </div>
        {image && <figure className="project-preview">
          <figcaption>Project preview</figcaption>
          <button type="button" className="project-preview-button" aria-label="Open full-size project preview"
            onClick={() => openWindow('imgfile', { ...image, name: project.displayName ?? project.name })}
          >
            <ProjectImage image={image} describe style={['rocketair', 'sidcup'].includes(project.thumbnailStyle) ? project.thumbnailStyle : undefined} />
            <span className="project-preview-expand project-mobile-copy"><Maximize2 size={16} aria-hidden="true" /></span>
          </button>
        </figure>}
        <div className="project-mobile-copy project-summary-sections">
          {project.highlights?.length > 0 && <section>
            <h2>Key highlights</h2>
            <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>}
          {stack.length > 0 && <section>
            <h2>Technologies</h2>
            <ul className="project-stack">{stack.map((item) => <li key={item}>{item.split(' — ')[0]}</li>)}</ul>
          </section>}
          {project.contributions?.length > 0 && <section>
            <h2>My contributions</h2>
            <ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>}
        </div>
        <div className="project-desktop-copy">
        {overview?.description?.length > 1 && (
          <section>
            <h2>{overview.subtitle ?? (project.role ? 'My contributions' : 'About this project')}</h2>
            {overview.description.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        )}
        <ProjectSections project={project} skip={overview} skipStack />
        {stack.length > 0 && <section><h2>Technologies</h2><ul>{stack.map((item) => <li key={item}>{item}</li>)}</ul></section>}
        </div>
      </article>
    </>
  );
};
