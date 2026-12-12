import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import useWindowStore from '../store/window';
import { WindowControls } from '../components';
import WindowWrapper from '../hoc/WindowWrapper';
import { gallery } from '../constants';

const ViewerPhoto = ({ src, alt }) => {
  const [imageState, setImageState] = useState('loading');

  return (
    <>
      {imageState === 'loading' && <span className="viewer-image-loading" role="status">Loading photo…</span>}
      {imageState === 'error' ? (
        <div className="viewer-image-fallback"><ImageOff aria-hidden="true" /><span>Photo couldn’t be loaded</span></div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={() => setImageState('loaded')}
          onError={() => setImageState('error')}
        />
      )}
    </>
  );
};

const ImageContent = () => {
  const { windows, openWindow } = useWindowStore();
  const data = windows.imgfile?.data;
  const touchStartX = useRef(null);
  const galleryIndex = Number.isInteger(data?.galleryIndex) ? data.galleryIndex : null;
  const currentPhoto = galleryIndex === null ? null : gallery[galleryIndex];
  const imageUrl = currentPhoto?.img || data?.imageUrl;
  const name = currentPhoto ? `Gallery Photo ${currentPhoto.id}` : data?.name || 'Photo';

  if (!data) return null;

  const navigate = (direction) => {
    if (galleryIndex === null || gallery.length < 2) return;
    const nextIndex = (galleryIndex + direction + gallery.length) % gallery.length;
    const nextPhoto = gallery[nextIndex];
    openWindow('imgfile', {
      ...nextPhoto,
      name: `Gallery Photo ${nextPhoto.id}`,
      icon: '/images/image.png',
      kind: 'file',
      fileType: 'img',
      imageUrl: nextPhoto.img,
      galleryIndex: nextIndex,
    });
  };

  return (
    <>
      <div id="window-header" className="image-viewer-header">
        <WindowControls target="imgfile" />
        <h2>{name}</h2>
        {galleryIndex !== null && (
          <div className="image-viewer-controls">
            <button type="button" onClick={() => navigate(-1)} aria-label="Previous photo"><ChevronLeft /></button>
            <button type="button" onClick={() => navigate(1)} aria-label="Next photo"><ChevronRight /></button>
          </div>
        )}
      </div>
      <div
        className="image-viewer-stage"
        onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(distance) > 55) navigate(distance < 0 ? 1 : -1);
          touchStartX.current = null;
        }}
      >
        <ViewerPhoto key={imageUrl} src={imageUrl} alt={name} />
      </div>
      {galleryIndex !== null && <p className="image-viewer-count">{galleryIndex + 1} of {gallery.length}</p>}
    </>
  );
};

const ImageContentWindow = WindowWrapper(ImageContent, 'imgfile');
export default ImageContentWindow;
