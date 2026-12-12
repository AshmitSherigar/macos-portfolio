import dayjs from 'dayjs';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { moveMobileApp, readMobileLayout, saveMobileLayout } from '../store/mobileLayout';
import { dockApps, locations } from '../constants';
import useWindowStore from '../store/window';
import useLocationStore from '../store/location';

const mobileNames = {
  finder: 'Files',
  photos: 'Photos',
  contact: 'Contacts',
  terminal: 'Shortcuts',
};

const mobileApps = [
  { id: 'projects', name: 'Projects', icon: 'folder.png' },
  ...dockApps.map((app) => ({ ...app, name: mobileNames[app.id] || app.name })),
  { id: 'about', name: 'About Me', icon: 'txt.png' },
  { id: 'resume', name: 'Resume', icon: 'pdf.png', canOpen: true },
];

gsap.registerPlugin(Flip);

const appById = new Map(mobileApps.map((app) => [app.id, app]));
const appIds = [...appById.keys()];
const defaultDock = ['projects', 'resume', 'contact', 'terminal'];
const defaultLayout = { grid: appIds.filter((id) => !defaultDock.includes(id)), dock: defaultDock };

const MobileHome = () => {
  const [layout, setLayout] = useState(() => readMobileLayout(appIds, defaultLayout));
  const [editing, setEditing] = useState(false);
  const [drag, setDrag] = useState(null);
  const [preview, setPreview] = useState(null);
  const displayedLayout = preview ?? layout;
  const homeRef = useRef(null);
  const dragPreviewRef = useRef(null);
  const press = useRef(null);
  const suppressClick = useRef(false);
  const flip = useRef(null);

  useEffect(() => {
    const home = homeRef.current;
    const preventDragScroll = (event) => {
      if (press.current?.dragging && event.cancelable) event.preventDefault();
    };
    home.addEventListener('touchmove', preventDragScroll, { passive: false });
    return () => {
      home.removeEventListener('touchmove', preventDragScroll);
      clearTimeout(press.current?.timer);
    };
  }, []);

  useEffect(() => saveMobileLayout(layout), [layout]);

  useLayoutEffect(() => {
    if (!flip.current) return;
    const previous = flip.current;
    flip.current = null;
    const animation = Flip.from(previous, {
      targets: homeRef.current.querySelectorAll('[data-app-id]'),
      duration: 0.22,
      ease: 'power2.out',
    });
    return () => animation.kill();
  }, [displayedLayout]);

  const capturePositions = () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flip.current = Flip.getState(homeRef.current.querySelectorAll('[data-app-id]'));
    }
  };

  const destination = (pending, x, y) => {
    const contains = (box) => x >= box.left && x < box.right && y >= box.top && y < box.bottom;
    const zone = pending.zones.find(({ box, clip }) => contains(box) && (!clip || contains(clip)));
    if (!zone) return { key: '', next: layout };
    const anchor = zone.slots.find(({ box }) => contains(box))?.id;
    return { key: `${zone.name}:${anchor ?? ''}`, next: moveMobileApp(layout, pending.id, zone.name, anchor) };
  };

  const finish = (event, drop) => {
    const pending = press.current;
    if (!pending || pending.pointerId !== event.pointerId) return;
    clearTimeout(pending.timer);
    press.current = null;
    if (!pending.dragging) return;
    setDrag(null);
    const target = drop ? destination(pending, event.clientX, event.clientY) : null;
    const next = target ? (target.key === pending.target ? displayedLayout : target.next) : layout;
    if (next !== displayedLayout) capturePositions();
    setPreview(null);
    if (next !== layout) setLayout(next);
  };

  const start = (event, id) => {
    if (event.button !== 0 || !event.isPrimary || press.current) return;
    suppressClick.current = false;
    const { pointerId, clientX, clientY } = event;
    const button = event.currentTarget;
    const icon = button.querySelector('img').getBoundingClientRect();
    const pending = { id, pointerId, x: clientX, y: clientY, dragging: false };
    press.current = pending;
    const activate = () => {
      if (press.current !== pending) return;
      // Keep the hit targets fixed while Flip animates the visible icons.
      pending.zones = [...homeRef.current.querySelectorAll('[data-drop-zone]')].map((zone) => ({
        name: zone.dataset.dropZone,
        box: zone.getBoundingClientRect(),
        clip: zone.closest('.mobile-home-content')?.getBoundingClientRect(),
        slots: [...zone.querySelectorAll('[data-app-id]')].map((slot) => ({
          id: slot.dataset.appId,
          box: slot.getBoundingClientRect(),
        })),
      }));
      pending.target = '';
      pending.dragging = true;
      suppressClick.current = true;
      homeRef.current.setPointerCapture(pointerId);
      setEditing(true);
      pending.offsetX = clientX - icon.left;
      pending.offsetY = clientY - icon.top;
      setDrag({ id, left: icon.left, top: icon.top, size: icon.width });
    };
    if (editing) activate();
    else {
      button.setPointerCapture(pointerId);
      pending.timer = setTimeout(activate, 450);
    }
  };

  const move = (event) => {
    const pending = press.current;
    if (!pending || event.pointerId !== pending.pointerId) return;
    if (pending.dragging) {
      const { clientX, clientY } = event;
      if (dragPreviewRef.current) {
        dragPreviewRef.current.style.translate =
          `${clientX - pending.offsetX}px ${clientY - pending.offsetY}px`;
      }
      const { key, next } = destination(pending, clientX, clientY);
      if (key !== pending.target) {
        pending.target = key;
        if (next !== displayedLayout) {
          capturePositions();
          setPreview(next === layout ? null : next);
        }
      }
    } else if (Math.hypot(event.clientX - pending.x, event.clientY - pending.y) > 9) {
      clearTimeout(pending.timer);
      suppressClick.current = true;
    }
  };

  const { openWindow, windows } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const time = dayjs().format('h:mm');
  const activeApp = Object.entries(windows).find(([, window]) => window.isOpen);
  const handleOpen = (id) => {
    if (id === 'about') {
      const note = locations.about.children.find((file) => file.name === 'about-me.txt');
      if (note) openWindow('txtfile', note);
      return;
    }
    if (id === 'trash') {
      setActiveLocation(locations.trash);
      openWindow('finder');
      return;
    }
    openWindow(id);
  };

  const renderApp = (id, inDock = false) => {
    const { name, icon, canOpen } = appById.get(id);
    const artwork = <img src={`/images/${icon}`} alt="" draggable={false} />;
    return (
      <button
        key={id}
        type="button"
        className={inDock ? 'mobile-dock-app' : 'mobile-app'}
        aria-label={name}
        data-app-id={id}
        data-flip-id={id}
        data-dragging={drag?.id === id || undefined}
        onPointerDown={(event) => start(event, id)}
        onClick={() => {
          if (!suppressClick.current && !editing && canOpen !== false) handleOpen(id);
          suppressClick.current = false;
        }}
      >
        <span className="mobile-app-icon">{artwork}</span>
        {!inDock && <span>{name}</span>}
      </button>
    );
  };

  return (
    <section
      id="mobile-home"
      ref={homeRef}
      aria-label="Portfolio home screen"
      data-editing={editing || undefined}
      onPointerMove={move}
      onPointerUp={(event) => finish(event, true)}
      onPointerCancel={(event) => finish(event, false)}
      onLostPointerCapture={(event) => {
        if (event.target === homeRef.current) finish(event, false);
      }}
      onContextMenu={(event) => {
        if (event.target.closest('[data-app-id]')) event.preventDefault();
      }}
      onClick={(event) => {
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        if (editing && !event.target.closest('button')) setEditing(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        const pointerId = press.current?.pointerId;
        if (pointerId !== undefined) finish({ pointerId }, false);
        setEditing(false);
      }}
    >
      <div className="mobile-status-bar" aria-label={`Current time ${time}`}>
        <time>{time}</time>
        <div className="mobile-status-icons" aria-hidden="true">
          <span className="mobile-signal"><i /><i /><i /><i /></span>
          <span className="mobile-wifi">⌁</span>
          <span className="mobile-battery"><i /></span>
        </div>
      </div>

      <div className="mobile-home-content">
        <section className="mobile-widget" aria-label="About Ashmit">
          <img src="/images/ashmit.jpeg" alt="" />
          <div>
            <p className="mobile-widget-eyebrow">PORTFOLIO</p>
            <h1>Ashmit Sherigar</h1>
            <p>Software Developer</p>
          </div>
        </section>

        <div className="mobile-app-grid" data-drop-zone="grid">
          {displayedLayout.grid.map((id) => renderApp(id))}
        </div>
      </div>

      <div className="mobile-dock" aria-label="Favorite apps" data-drop-zone="dock">
        {displayedLayout.dock.map((id) => renderApp(id, true))}
      </div>
      {editing && <button className="mobile-edit-done" type="button" onClick={() => setEditing(false)}>Done</button>}
      {drag && createPortal(
        <img
          ref={dragPreviewRef}
          className="mobile-drag-preview"
          src={`/images/${appById.get(drag.id).icon}`}
          alt=""
          style={{ width: drag.size, translate: `${drag.left}px ${drag.top}px` }}
        />,
        document.body,
      )}
      <div className={`mobile-home-indicator ${activeApp ? 'has-open-app' : ''}`} aria-hidden="true" />
    </section>
  );
};

export default MobileHome;
