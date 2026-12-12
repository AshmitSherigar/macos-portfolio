import React, { useState } from 'react';
import WindowWrapper from '../hoc/WindowWrapper';
import { techStack, socials } from '../constants';
import { Check, FileText, Flag, FolderOpen, Mail, Sparkles } from 'lucide-react';
import { WindowControls } from '../components';
import useWindowStore from '../store/window';

const ShortcutRow = ({ href, onClick, expanded, tone, icon, title, subtitle }) => {
  const Element = href ? 'a' : 'button';
  const navigation = href
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { type: 'button', onClick, 'aria-expanded': expanded };

  return (
    <Element className="shortcut-row" {...navigation}>
      <span className={`shortcut-symbol ${tone}`} aria-hidden="true">{icon}</span>
      <span className="shortcut-row-copy">
        <strong>{title}</strong>
        <small>{subtitle}</small>
      </span>
    </Element>
  );
};

const Terminal = React.memo(() => {
  const [showSkills, setShowSkills] = useState(false);
  const { openWindow } = useWindowStore();
  const github = socials.find(({ text }) => text === 'Github');


  return (
    <>
      <div id="window-header">
        <WindowControls target="terminal" />
        <h2 className="terminal-desktop-title">Tech Stack</h2>
        <h2 className="terminal-mobile-title">Shortcuts</h2>
      </div>
      <div className="techstack terminal-desktop-content">
        <p>
          <span className="font-bold">@ashmit_sherigar % </span>
          show tech stack
        </p>
        <div className="label">
          <p className="w-32">Category</p>
          <p>Technologies</p>
        </div>
        <ul className="content">
          {techStack.map(({ category, items }) => (
            <li key={category} className="flex items-center">
              <Check className="check" size={20} />
              <h3>{category}</h3>
              <ul>
                {items.map((item, index) => (
                  <li key={item}>{item}{index < items.length - 1 ? ',' : ''}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="footnote">
          <p><Check size={20} />{techStack.length} skill categories available</p>
          <p className="text-black"><Flag size={15} fill="black" />Portfolio skills</p>
        </div>
      </div>

      <div className="shortcuts-mobile-content">
        <p className="shortcuts-intro">Quick ways to explore Ashmit’s portfolio.</p>
        <div className="shortcuts-action-list">
          <ShortcutRow tone="projects" icon={<FolderOpen />} title="Explore projects"
            subtitle="Browse projects and contributions" onClick={() => openWindow('projects')} />
          <ShortcutRow tone="skills" icon={<Sparkles />} title="View skills"
            subtitle={showSkills ? 'Hide technology list' : 'Browse technology categories'}
            expanded={showSkills} onClick={() => setShowSkills((show) => !show)} />
          <ShortcutRow tone="resume" icon={<FileText />} title="Open resume"
            subtitle="View or download the PDF" onClick={() => openWindow('resume')} />
          <ShortcutRow tone="contact" icon={<Mail />} title="Contact"
            subtitle="Find Ashmit’s contact links" onClick={() => openWindow('contact')} />
          {github && (
            <ShortcutRow tone="github" icon={<img src={github.icon} alt="" />} title="Open GitHub"
              subtitle="View public repositories" href={github.link} />
          )}
        </div>
        {showSkills && (
          <div className="shortcuts-skills-panel" aria-label="Technology skills">
            {techStack.map(({ category, items }) => (
              <section key={category}>
                <h3>{category}</h3>
                <p>{items.join(' · ')}</p>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
});

const TerminalWindow = WindowWrapper(Terminal, 'terminal');
export default TerminalWindow;
