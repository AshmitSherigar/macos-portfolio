import { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Globe, Search, SquaresIntersect } from 'lucide-react';
import { WindowControls } from '../components';
import { locations, socials } from '../constants';
import useWindowStore from '../store/window';

const favorites = [
  ...socials.filter(({ text }) => ['Github', 'LinkedIn'].includes(text))
    .map(({ text, link, icon }) => ({ label: text === 'Github' ? 'GitHub' : text, href: link, icon })),
  ...locations.work.children.flatMap((project) => project.children
    .filter(({ href }) => href && new URL(href).hostname !== 'github.com')
    .map(({ href }) => ({ label: project.name.split(' — ')[0], href }))),
];

const AddressBar = () => (
  <div className="safari-address">
    <Search size={16} aria-hidden="true" />
    <span>Search or enter website name</span>
  </div>
);

const Safari = ({ isOpen }) => {
  const closeWindow = useWindowStore((state) => state.closeWindow);
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <div id="window-header" className="safari-toolbar">
        <WindowControls
          target="safari"
          onMinimize={() => closeWindow('safari')}
          onToggleSize={() => setExpanded((value) => !value)}
          expanded={expanded}
        />
        <AddressBar />
      </div>
      <div className="safari-start" data-expanded={expanded}>
        <h1>Favorites</h1>
        <ul className="safari-favorites">
          {favorites.map(({ label, href, icon }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <span className="safari-favorite-icon">
                  {icon ? <img src={icon} alt="" /> : <Globe size={24} aria-hidden="true" />}
                </span>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {isOpen && (
        <div className="safari-bottom">
          <AddressBar />
          <div className="safari-symbols" aria-hidden="true">
            <ChevronLeft /><ChevronRight /><BookOpen /><SquaresIntersect />
          </div>
        </div>
      )}
    </>
  );
};

export default Safari;
