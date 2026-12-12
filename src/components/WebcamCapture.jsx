import { useCallback, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { Camera as CameraIcon, RefreshCw } from 'lucide-react';

const cameraMessage = (error) => {
  switch (error?.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
      return 'Camera access was denied. Allow camera access in your browser settings, then reopen Camera.';
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return 'No camera is available on this device.';
    case 'NotReadableError':
    case 'TrackStartError':
      return 'The camera is unavailable or being used by another application.';
    case 'OverconstrainedError':
      return 'This camera does not support the selected direction. Try switching cameras.';
    default:
      return 'The camera could not be started. Check browser permissions and try again.';
  }
};

const WebcamCapture = ({ sendImage, active = true }) => {
  const [cameraError, setCameraError] = useState(() => (
    typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia
      ? 'Camera access is unavailable here. Open this portfolio over HTTPS in a browser that supports camera access.'
      : null
  ));
  const [cameraReady, setCameraReady] = useState(false);
  const [facingMode, setFacingMode] = useState('user');
  const [canSwitchCamera, setCanSwitchCamera] = useState(false);
  const webcamRef = useRef(null);

  const handleCameraError = (error) => {
    setCameraReady(false);
    setCameraError(cameraMessage(error));
  };

  const handleCameraSuccess = async () => {
    setCameraError(null);
    setCameraReady(true);
    try {
      const devices = await navigator.mediaDevices?.enumerateDevices?.();
      setCanSwitchCamera((devices || []).filter((device) => device.kind === 'videoinput').length > 1);
    } catch {
      setCanSwitchCamera(false);
    }
  };

  const capture = useCallback(() => {
    if (!cameraReady) return;
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) sendImage(imageSrc);
  }, [cameraReady, sendImage]);

  const switchCamera = () => {
    setCameraReady(false);
    setCameraError(null);
    setFacingMode((current) => current === 'user' ? 'environment' : 'user');
  };

  if (!active) return null;

  return (
    <div className="camera-capture-surface">
      {cameraError ? (
        <div className="camera-message" role="alert">
          <CameraIcon aria-hidden="true" />
          <p>{cameraError}</p>
        </div>
      ) : (
        <>
          <Webcam
            key={facingMode}
            className="react-webcam"
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: { ideal: facingMode } }}
            onUserMedia={handleCameraSuccess}
            onUserMediaError={handleCameraError}
          />
          {!cameraReady && <div className="camera-message camera-loading" role="status">Starting camera…</div>}
          {cameraReady && canSwitchCamera && (
            <button type="button" className="camera-switch" onClick={switchCamera} aria-label="Switch camera">
              <RefreshCw aria-hidden="true" />
            </button>
          )}
          <button type="button" onClick={capture} className="camera-shutter" disabled={!cameraReady} aria-label="Take photo">
            <span />
          </button>
        </>
      )}
    </div>
  );
};

export default WebcamCapture;
