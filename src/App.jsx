import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { Navbar, Welcome, Dock, Home, MobileHome } from './components';
import useWindowStore from './store/window';
import { Projects, ProjectDetail } from './windows/Projects';
import WindowWrapper from './hoc/WindowWrapper';
import {
  Contact,
  Finder,
  Gallery,
  ImageContent,
  Resume,
  Terminal,
  Text,
  Preloader,
  Camera,
  Safari,
} from './windows';

gsap.registerPlugin(Draggable);

const ProjectsWindow = WindowWrapper(Projects, 'projects');
const ProjectDetailWindow = WindowWrapper(ProjectDetail, 'projectdetail');
const SafariWindow = WindowWrapper(Safari, 'safari');

const App = () => {
  const windows = useWindowStore((state) => state.windows);
  const previousOpen = useRef(new Set());
  const mobileHistory = useRef([]);

  useEffect(() => {
    const currentlyOpen = new Set(Object.entries(windows).filter(([, value]) => value.isOpen).map(([key]) => key));
    const newlyOpened = [...currentlyOpen].filter((key) => !previousOpen.current.has(key));
    if (window.matchMedia('(max-width: 900px)').matches && newlyOpened.length) {
      const key = newlyOpened[newlyOpened.length - 1];
      window.history.pushState({ mobileApp: key }, '');
      mobileHistory.current.push(key);
    }
    previousOpen.current = currentlyOpen;
  }, [windows]);

  useEffect(() => {
    const handleBack = (event) => {
      if (!window.matchMedia('(max-width: 900px)').matches) return;
      const key = mobileHistory.current.pop() || event.state?.mobileApp;
      if (key) useWindowStore.getState().closeWindow(key);
      else {
        const topWindow = Object.entries(useWindowStore.getState().windows)
          .filter(([, value]) => value.isOpen)
          .sort((a, b) => b[1].zIndex - a[1].zIndex)[0];
        if (topWindow) useWindowStore.getState().closeWindow(topWindow[0]);
      }
    };
    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, []);

  return (
    <>
      <main>
      <Preloader/>
        <Navbar />
        <Welcome />
        <Dock />
        <MobileHome />

        <Terminal />
        <Resume />
        <Finder />
        <ProjectsWindow />
        <ProjectDetailWindow />
        <Gallery />
        <Text />
        <ImageContent />
        <Contact />
        <Camera />
        <SafariWindow />
        <Home />
      </main>
    </>
  );
};

export default App;
