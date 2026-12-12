import { useState } from 'react';
import { ImageOff, Mail, Search, X } from 'lucide-react';
import { WindowControls } from '../components';
import WindowWrapper from '../hoc/WindowWrapper';
import { gallery, photosLinks } from '../constants';
import useWindowStore from '../store/window';

const Gallery = () => {
  const { openWindow } = useWindowStore();
  const [activeCategory, setActiveCategory] = useState('Library');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [imageStates, setImageStates] = useState({});
  const hasCategoryContent = activeCategory === 'Library';
  const visiblePhotos = hasCategoryContent
    ? gallery.filter((photo) => `Gallery image ${photo.id}`.toLowerCase().includes(query.trim().toLowerCase()))
    : [];

  const openPhoto = (photo, index) => openWindow('imgfile', {
    ...photo,
    name: `Gallery Photo ${photo.id}`,
    icon: '/images/image.png',
    kind: 'file',
    fileType: 'img',
    imageUrl: photo.img,
    galleryIndex: index,
  });

  const setImageState = (id, state) => {
    setImageStates((current) => ({ ...current, [id]: state }));
  };

  const categoryNavigation = (className) => (
    <div className={className} role="tablist" aria-label="Photo categories">
      {photosLinks.map(({ id, icon, title }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={activeCategory === title}
          className={activeCategory === title ? 'active' : ''}
          onClick={() => setActiveCategory(title)}
        >
          <img src={icon} alt="" />
          <span>{title}</span>
        </button>
      ))}
    </div>
  );

  return (
    <>
      <div id="window-header">
        <WindowControls target="photos" />
        <h2 className="gallery-desktop-title">Photos</h2>
        <div className="gallery-desktop-actions">
          <Mail className="icon" aria-label="Share photos" />
          <button type="button" className="icon" aria-label="Search photos" onClick={() => setSearchOpen((open) => !open)}>
            <Search />
          </button>
        </div>
      </div>
      {searchOpen && (
        <div className="gallery-search">
          <Search aria-hidden="true" />
          <input
            type="search"
            aria-label="Search photos"
            placeholder="Search your library"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X /></button>
        </div>
      )}
      <div className="gallery-layout">
        <aside className="sidebar gallery-sidebar">
          <h2>Albums</h2>
          {categoryNavigation('gallery-category-list')}
        </aside>
        <div className="gallery-main">
          <div className="gallery-heading">
            <h2>{activeCategory}</h2>
            {hasCategoryContent && <span>{visiblePhotos.length} photos</span>}
            <button type="button" className="gallery-mobile-search" aria-label="Search photos" onClick={() => setSearchOpen((open) => !open)}>
              <Search aria-hidden="true" />
            </button>
          </div>
          <div className="gallery-mobile-category-bar">
            {categoryNavigation('gallery-mobile-categories')}
          </div>
          {visiblePhotos.length ? (
            <ul className="gallery-grid">
              {visiblePhotos.map((photo) => {
                const state = imageStates[photo.id] || 'loading';
                return (
                  <li key={photo.id}>
                    <button type="button" onClick={() => openPhoto(photo, gallery.findIndex((item) => item.id === photo.id))} aria-label={`Open Gallery image ${photo.id}`}>
                      {state === 'loading' && <span className="gallery-image-loading" aria-label="Loading image"><i /></span>}
                      {state === 'error' ? (
                        <span className="gallery-image-fallback"><ImageOff aria-hidden="true" /><span>Image unavailable</span></span>
                      ) : (
                        <img
                          src={photo.img}
                          alt={`Gallery image ${photo.id}`}
                          loading="lazy"
                          onLoad={() => setImageState(photo.id, 'loaded')}
                          onError={() => setImageState(photo.id, 'error')}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="gallery-empty-state">
              <ImageOff aria-hidden="true" />
              <p>{hasCategoryContent ? 'No photos match your search.' : `No ${activeCategory.toLowerCase()} photos yet.`}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const GalleryWindow = WindowWrapper(Gallery, 'photos');
export default GalleryWindow;
