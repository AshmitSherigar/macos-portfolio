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
    const { isOpen, zIndex } = windows[windowKey];
    const isActive = isOpen && Object.values(windows).every((item) => !item.isOpen || item.zIndex <= zIndex);
    const ref = useRef(null);

    useGSAP(() => {
      const el = ref.current;
      if (!el || !isOpen || !window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)').matches) return;

      gsap.fromTo(
        el,
        { scale: 0.8, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
      );
    }, [isOpen]);

    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

      const media = gsap.matchMedia();
      media.add('(min-width: 901px)', () => {
        const [instance] = Draggable.create(el, {
          onPress: () => focusWindow(windowKey),
          trigger: el.querySelector('#window-header'),
        });
        return () => instance.kill();
      });

      return () => media.revert();
    }, []);

    return (
      <section id={windowKey} ref={ref} style={{ zIndex }} hidden={!isOpen} className="absolute mobile-app-view">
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
          }} aria-label={`Back to ${'previous screen'}`}>‹ <span>{'Back'}</span></button>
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
