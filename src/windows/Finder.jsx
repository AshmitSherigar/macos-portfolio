import { useRef, useState } from 'react';
import {
  Clock3,
  FolderOpen,
  Grid2X2,
  Star,
  X,
} from 'lucide-react';
import { WindowControls } from '../components';
import WindowWrapper from '../hoc/WindowWrapper';
import { locations } from '../constants';
import useLocationStore from '../store/location';
import clsx from 'clsx';
import useWindowStore from '../store/window';

const locationList = Object.values(locations);

const Finder = () => {
  const {
    activeLocation,
    navigationStack,
    recentItems,
    isFilesRoot,
    setActiveLocation,
    navigateToLocation,
    goBack,
    setFilesRoot,
    recordRecentItem,
  } = useLocationStore();
  const { openWindow } = useWindowStore();
  const [mobileTab, setMobileTab] = useState('browse');
  const [contextItem, setContextItem] = useState(null);
  const [selection, setSelection] = useState(null);
  const [folderOrders, setFolderOrders] = useState(new Map());
  const desktopDrag = useRef(null);
  const pressTimer = useRef(null);
  const pressStart = useRef(null);
  const longPressHandled = useRef(false);

  const openItem = (item, parent = activeLocation) => {
    recordRecentItem(item, parent);
    if (item.fileType === 'pdf') return openWindow('resume');
    if (item.kind === 'folder') return navigateToLocation(item);
    if (['fig', 'url'].includes(item.fileType) && item.href) {
      return window.open(item.href, '_blank', 'noopener,noreferrer');
    }
    openWindow(`${item.fileType}${item.kind}`, item);
  };

  const selectLocation = (location) => {
    setActiveLocation(location);
    setMobileTab('browse');
  };

  const backInFiles = () => {
    if (navigationStack.length) {
      goBack();
    } else {
      setFilesRoot(true);
    }
  };

  const openRecent = (entry) => {
    setActiveLocation(entry.parent);
    setMobileTab('browse');
    openItem(entry.item, entry.parent);
  };

  const clearPressTimer = () => {
    if (pressTimer.current) window.clearTimeout(pressTimer.current);
    pressTimer.current = null;
  };

  const handlePointerDown = (event, item) => {
    if (event.pointerType !== 'touch') return;
    clearPressTimer();
    longPressHandled.current = false;
    pressStart.current = { x: event.clientX, y: event.clientY };
    pressTimer.current = window.setTimeout(() => {
      longPressHandled.current = true;
      setContextItem(item);
    }, 520);
  };

  const handlePointerMove = (event) => {
    if (!pressStart.current || !pressTimer.current) return;
    const deltaX = Math.abs(event.clientX - pressStart.current.x);
    const deltaY = Math.abs(event.clientY - pressStart.current.y);
    if (deltaX > 10 || deltaY > 10) clearPressTimer();
  };

  const handlePointerEnd = () => {
    clearPressTimer();
    pressStart.current = null;
  };

  const handleOpenClick = (item) => {
    if (longPressHandled.current) {
      longPressHandled.current = false;
      return;
    }
    openItem(item);
  };

  const renderItem = (item, index) => {
    const file = item.kind === 'file';
    return (
      <li key={`${item.name}-${index}`} className={clsx(contextItem === item && 'is-selected')}>
        <button
          type="button"
          onClick={() => handleOpenClick(item)}
          onPointerDown={(event) => handlePointerDown(event, item)}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onContextMenu={(event) => {
            if (!window.matchMedia('(max-width: 900px)').matches) return;
            event.preventDefault();
            longPressHandled.current = true;
            setContextItem(item);
          }}
          aria-label={`${file ? 'Open file' : 'Open folder'} ${item.name}`}
        >
          <img src={item.icon} alt="" />
          <p>{item.name}</p>
        </button>
      </li>
    );
  };

  const renderLocationCard = (location, index) => (
    <li key={`${location.name}-${index}`}>
      <button type="button" onClick={() => selectLocation(location)}>
        <img src={location.icon} alt="" />
        <span>{location.name}</span>
        <small>{location.children?.length || 0} items</small>
      </button>
    </li>
  );

  const renderMobileRecent = (entry) => {
    const itemIcon = entry.item.icon || '/images/plain.png';
    return (
      <li key={entry.key}>
        <button type="button" onClick={() => openRecent(entry)}>
          <img src={itemIcon} alt="" />
          <span><strong>{entry.item.name}</strong><small>{entry.parent?.name || 'Files'}</small></span>
          <span className="files-recent-chevron">›</span>
        </button>
      </li>
    );
  };

  const renderList = (name, items) => (
    <div>
      <h3>{name}</h3>
      {items.map((item, index) => (
        <ul key={`${item.name}-${index}`}>
          <li
            onClick={() => setActiveLocation(item)}
            className={clsx(item.id === activeLocation.id ? 'active' : 'not-active')}
          >
            <img src={item.icon} className="w-4" alt={item.name} />
            <p className="text-sm font-medium truncate">{item.name}</p>
          </li>
        </ul>
      ))}
    </div>
  );

  const currentItems = activeLocation?.children || [];
  const desktopItems = folderOrders.get(activeLocation) ?? currentItems;
  const reorderDesktopItems = (event, target) => {
    event.preventDefault();
    const source = desktopDrag.current;
    desktopDrag.current = null;
    if (!source || source === target || !desktopItems.includes(source)) return;
    const reordered = desktopItems.filter((item) => item !== source);
    reordered.splice(desktopItems.indexOf(target), 0, source);
    setFolderOrders((orders) => new Map(orders).set(activeLocation, reordered));
  };

  return (
    <>
      <div id="window-header" className="finder-desktop-header">
        <WindowControls target="finder" />
        <Grid2X2 className="icon" aria-hidden="true" />
      </div>

      <div className="finder-mobile-view">
        <header className="files-mobile-header">
          {mobileTab === 'browse' && !isFilesRoot ? (
            <button type="button" className="files-back-button" onClick={backInFiles}>
              ‹ <span>{navigationStack.at(-1)?.name || 'Browse'}</span>
            </button>
          ) : <span />}
          <h2>{mobileTab === 'browse' ? (isFilesRoot ? 'Browse' : activeLocation.name) : mobileTab === 'recents' ? 'Recents' : 'Favorites'}</h2>
          <span />
        </header>

        {mobileTab === 'browse' && (
          <div className="files-mobile-scroll">
            {isFilesRoot ? (
              <>
                <h3 className="files-section-title">Locations</h3>
                <ul className="files-location-grid">
                  {locationList.map(renderLocationCard)}
                </ul>
              </>
            ) : (
              <>
                <div className="files-current-location">
                  <h3>{activeLocation.name}</h3>
                  <span>{currentItems.length} items</span>
                </div>
                {currentItems.length ? (
                  <ul className="files-item-grid">
                    {currentItems.map((item, index) => renderItem(item, index, true))}
                  </ul>
                ) : (
                  <div className="files-empty-state"><FolderOpen aria-hidden="true" /><p>This folder is empty.</p></div>
                )}
              </>
            )}
          </div>
        )}

        {mobileTab === 'favorites' && (
          <div className="files-mobile-scroll">
            <h3 className="files-section-title">Favorites</h3>
            <ul className="files-location-grid">
              {locationList.map(renderLocationCard)}
            </ul>
          </div>
        )}

        {mobileTab === 'recents' && (
          <div className="files-mobile-scroll">
            {recentItems.length ? (
              <ul className="files-recents-list">{recentItems.map(renderMobileRecent)}</ul>
            ) : (
              <div className="files-empty-state"><Clock3 aria-hidden="true" /><p>Files you open will appear here.</p></div>
            )}
          </div>
        )}

        <div className="files-mobile-tabbar" role="tablist" aria-label="Files navigation">
          <button type="button" role="tab" aria-selected={mobileTab === 'browse'} onClick={() => { setMobileTab('browse'); setFilesRoot(true); }}>
            <FolderOpen /><span>Browse</span>
          </button>
          <button type="button" role="tab" aria-selected={mobileTab === 'recents'} onClick={() => setMobileTab('recents')}>
            <Clock3 /><span>Recents</span>
          </button>
          <button type="button" role="tab" aria-selected={mobileTab === 'favorites'} onClick={() => setMobileTab('favorites')}>
            <Star /><span>Favorites</span>
          </button>
        </div>

        {contextItem && (
          <div className="files-context-backdrop" onClick={() => setContextItem(null)}>
            <div className="files-context-sheet" role="dialog" aria-label={`${contextItem.name} actions`} onClick={(event) => event.stopPropagation()}>
              <div className="files-context-title"><span>{contextItem.name}</span><button type="button" aria-label="Close menu" onClick={() => setContextItem(null)}><X /></button></div>
              <button type="button" className="files-context-open" onClick={() => { const item = contextItem; setContextItem(null); openItem(item); }}>
                {contextItem.kind === 'folder' ? 'Open folder' : 'Open'}
              </button>
              <button type="button" className="files-context-cancel" onClick={() => setContextItem(null)}>Cancel</button>
            </div>
          </div>
        )}
      </div>

      <div className="finder-desktop-layout">
        <div className="sidebar">
          {renderList('Favorites', locationList)}
          {renderList('My Projects', locations.work.children)}
        </div>
        <ul className="finder-icon-grid">
          {desktopItems.map((item) => (
            <li key={item.id}
              onDragOver={(event) => {
                if (desktopDrag.current) event.preventDefault();
              }}
              onDrop={(event) => reorderDesktopItems(event, item)}
            >
              <button type="button" aria-pressed={selection === item} draggable
                onClick={(event) => {
                  setSelection(item);
                  if (event.detail === 0) openItem(item);
                }}
                onDoubleClick={() => openItem(item)}
                onDragStart={(event) => {
                  desktopDrag.current = item;
                  setSelection(item);
                  event.dataTransfer.effectAllowed = 'move';
                  event.dataTransfer.setData('text/plain', item.name);
                }}
                onDragEnd={() => { desktopDrag.current = null; }}
              >
                <img src={item.icon} alt="" draggable={false} />
                <span>{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const FinderWindow = WindowWrapper(Finder, 'finder');
export default FinderWindow;
