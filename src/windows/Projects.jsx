import { ChevronRight, Database, ExternalLink, Folder } from 'lucide-react';
import { locations } from '../constants';
import { WindowControls } from '../components';
import useWindowStore from '../store/window';

const projects = locations.work.children.filter((item) => item.kind === 'folder')
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

const projectFiles = (project) => ({
  overview: project.children.find((file) => file.fileType === 'txt' && file.name !== 'Tech Stack.txt'),
  stack: project.children.find((file) => file.name === 'Tech Stack.txt')?.description ?? [],
  image: project.children.find((file) => file.fileType === 'img'),
});

const ProjectImage = ({ image, describe = false, style }) => (
  <span className={style ? `project-image ${style}` : 'project-image'}>
    {style === 'antdb' ? <Database aria-hidden="true" /> : <Folder aria-hidden="true" />}
    {image && <img src={image.imageUrl} alt={describe ? image.name.replace(/\.[^.]+$/, '').replaceAll('-', ' ') + ' project preview' : ''} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} />}
  </span>
);

export const Projects = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  return (
    <>
      <div id="window-header"><WindowControls target="projects" /><h2>Projects</h2></div>
      <div className="projects-scroll">
        <h1 className="project-list-title">Projects</h1>
        <div className="project-list">
          {projects.map((project) => {
            const { overview, image, stack } = projectFiles(project);
            const technologies = project.previewStack ?? stack.slice(0, 3).map((item) => item.split(' — ')[0]);
            return (
              <button className="project-row" key={project.id} onClick={() => openWindow('projectdetail', project.id)} type="button">
                <ProjectImage image={image} style={project.thumbnailStyle} />
                <span className="project-row-copy">
                  <strong>{project.name}</strong>
                  {project.role && <small>{project.role}</small>}
                  <span>{project.summary ?? overview?.description?.[0]}</span>
                  <small>{technologies.join(' · ')}</small>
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
  const id = useWindowStore((state) => state.windows.projectdetail.data);
  const project = projects.find((item) => item.id === id);
  if (!project) return null;
  const { image, overview, stack } = projectFiles(project);
  return (
    <>
      <div id="window-header"><WindowControls target="projectdetail" /><h2>Project details</h2></div>
      <article className="projects-scroll" key={id}>
        <header className="project-editorial-header">
          <ProjectImage image={image} style={project.thumbnailStyle} />
          <div>
            <h1>{project.name}</h1>
            {project.role && <p className="project-role">{project.role}</p>}
          </div>
        </header>
        {overview?.description?.[0] && <p className="project-lead">{overview.description[0]}</p>}
        <div className="project-links">
          {project.children.filter((file) => file.href).map((file) => {
            const repository = new URL(file.href).hostname === 'github.com';
            return (
              <a
                key={file.id}
                href={file.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {repository ? 'GitHub Repository' : 'Visit Website'}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            );
          })}
        </div>
        {image && <figure className="project-preview">
          <figcaption>Project preview</figcaption>
          <ProjectImage image={image} describe />
        </figure>}
        {overview?.description?.length > 1 && (
          <section>
            <h2>{project.role ? 'My contributions' : 'About this project'}</h2>
            {overview.description.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        )}
        <ProjectSections project={project} skip={overview} skipStack />
        {stack.length > 0 && <section><h2>Technologies</h2><ul>{stack.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      </article>
    </>
  );
};
