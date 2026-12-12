import { useEffect, useState } from 'react';
import { Camera as CameraIcon } from 'lucide-react';
import { WindowControls, WebcamCapture } from '../components';
import WindowWrapper from '../hoc/WindowWrapper';
import clsx from 'clsx';
import useWindowStore from '../store/window';

const Camera = ({ isActive }) => {
  const { openWindow } = useWindowStore();
  const [visible, setVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  const streaming = isActive && visible;
  const [imageArray, setImageArray] = useState([]);

  const receiveImage = (data) => {
    setImageArray((previous) => [data, ...previous].slice(0, 7));
  };

  const openCapture = (image, index) => {
    openWindow('imgfile', {
      id: `capture-${index}`,
      name: `Camera Photo ${index + 1}`,
      icon: '/images/image.png',
      kind: 'file',
      fileType: 'img',
      imageUrl: image,
    });
  };

  return (
    <>
      <div id="window-header" className="camera-desktop-header">
        <WindowControls target="camera" />
        <h2>Camera</h2>
      </div>
      <div className="camera-app-content">
        <div className="camera-stage">
          {streaming && <WebcamCapture sendImage={receiveImage} />}
        </div>
        <div className="camera-roll" aria-label="Recent camera photos">
          <div className="camera-roll-heading"><CameraIcon aria-hidden="true" /><span>Recent</span></div>
          {imageArray.length ? (
            <div className="camera-roll-items">
              {imageArray.map((image, index) => (
                <button
                  type="button"
                  key={`${index}-${image.slice(0, 24)}`}
                  onClick={() => openCapture(image, index)}
                  aria-label={`Open captured photo ${index + 1}`}
                  className={clsx('camera-roll-photo', index === 0 && 'current')}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          ) : (
            <p className="camera-roll-empty">Captured photos will appear here.</p>
          )}
        </div>
      </div>
    </>
  );
};

const CameraWindow = WindowWrapper(Camera, 'camera');
export default CameraWindow;
