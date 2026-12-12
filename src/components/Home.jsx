import { locations } from '../constants';
import clsx from 'clsx';
import { useGSAP } from '@gsap/react';
import useWindowStore from '../store/window';
import useLocationStore from '../store/location';
import { Draggable } from 'gsap/all';
import { useRef } from 'react';

const projects = locations.work?.children ?? [];

const Home = () => {
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();

  const handleOpenProjectFinder = (project) => {
    setActiveLocation(project);
    openWindow('finder');
  };
  const home = useRef(null);
  useGSAP(() => {
    const desktop = home.current.closest('main');
    const instances = Draggable.create(home.current.querySelectorAll('.folder'), { bounds: desktop });
    const constrain = () => instances.forEach((instance) => instance.applyBounds(desktop));
    window.addEventListener('resize', constrain);
    return () => {
      window.removeEventListener('resize', constrain);
      instances.forEach((instance) => instance.kill());
    };
  }, []);

  return (
    <section id="home" ref={home}>
      <ul>
        {projects.map((project) => (
          <li
            key={project.id}
            className={clsx('group folder', project.windowPosition)}
            onClick={() => handleOpenProjectFinder(project)}
          >
            <img src="/images/folder.png" alt={project.name} />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Home;
