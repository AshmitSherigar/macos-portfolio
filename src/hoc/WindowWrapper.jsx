import { ChevronLeft } from 'lucide-react';
import { useRef } from 'react';
import useWindowStore from '../store/window';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import dayjs from 'dayjs';

const APP_TITLES = {
  projects: 'Projects', projectdetail: 'Project details',
  safari: 'Safari', terminal: 'Shortcuts', resume: 'Resume', finder: 'Files',
  photos: 'Photos', txtfile: 'Notes', imgfile: 'Quick Look', contact: 'Contacts', camera: 'Camera',
};


const WindowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const { focusWindow, windows } = useWindowStore();
    const { isOpen, isExpanded, zIndex } = windows[windowKey];
    const isActive = isOpen && Object.values(windows).every((item) => !item.isOpen || item.zIndex <= zIndex);
    const ref = useRef(null);

    const position = useRef({ x: 0, y: 0 });

    useGSAP(() => {
      const el = ref.current;
      if (!el || !isOpen || isExpanded) return;
      const header = el.querySelector('#window-header');
      if (!header) return;

      const media = gsap.matchMedia();
      media.add('(min-width: 901px)', () => {
        gsap.set(el, position.current);
        const [instance] = Draggable.create(el, { trigger: header, dragClickables: false });
        const constrain = () => {
          instance.update();
          const frame = el.getBoundingClientRect();
          const viewport = document.documentElement;
          const x = frame.left - instance.x;
          const y = frame.top - instance.y;
          const top = document.querySelector('main > nav')?.getBoundingClientRect().bottom || 0;
          const minX = 8 - x;
          const minY = top + 4 - y;
          instance.applyBounds({
            minX,
            maxX: Math.max(minX, viewport.clientWidth - frame.width - 8 - x),
            minY,
            maxY: Math.max(minY, viewport.clientHeight - header.offsetHeight - 12 - y),
          });
        };
        constrain();
        window.addEventListener('resize', constrain);
        const observer = new ResizeObserver(constrain);
        observer.observe(el);
        return () => {
          position.current = { x: instance.x, y: instance.y };
          observer.disconnect();
          window.removeEventListener('resize', constrain);
          instance.kill();
          gsap.set(el, { clearProps: 'transform' });
        };
      });
      return () => media.revert();
    }, { dependencies: [isOpen, isExpanded], revertOnUpdate: true });

    return (
      <section id={windowKey} ref={ref} style={{ zIndex }} hidden={!isOpen} data-window-expanded={isExpanded || undefined}
        onPointerDownCapture={() => {
          if (!isActive && window.matchMedia('(min-width: 901px)').matches) focusWindow(windowKey);
        }} className="absolute mobile-app-view">
        <div className="mobile-status-bar" aria-label={`Current time ${dayjs().format('h:mm')}`}>
          <time>{dayjs().format('h:mm')}</time>
          <div className="mobile-status-icons" aria-hidden="true">
            <span className="mobile-signal"><i /><i /><i /><i /></span>
            <span className="mobile-wifi">⌁</span>
            <span className="mobile-battery"><i /></span>
          </div>
        </div>
        <div className="mobile-app-navigation">
          <button type="button" onClick={() => {
            if (window.matchMedia('(max-width: 900px)').matches && window.history.state?.mobileApp === windowKey) {
              window.history.back();
            } else {
              useWindowStore.getState().closeWindow(windowKey);
            }
          }} aria-label="Back to previous screen"><ChevronLeft size={20} aria-hidden="true" /><span>Back</span></button>
          <strong>{APP_TITLES[windowKey] || 'App'}</strong>
          <span aria-hidden="true" />
        </div>
        <Component {...props} isOpen={isOpen} isActive={isActive} />
        <button
          type="button"
          className="mobile-app-home-indicator"
          aria-label="Close current app"
          onClick={() => {
            if (window.matchMedia('(max-width: 900px)').matches && window.history.state?.mobileApp === windowKey) {
              window.history.back();
            } else {
              useWindowStore.getState().closeWindow(windowKey);
            }
          }}
        />
      </section>
    );
  };
  Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`;
  return Wrapped;
};

export default WindowWrapper;
