import useWindowStore from '../store/window';

const WindowControls = ({ target, onMinimize, onToggleSize, expanded = false }) => {
  const { closeWindow } = useWindowStore();
  return (
    <div id="window-controls">
      <button type="button" className="close" aria-label="Close window" onClick={() => closeWindow(target)} />
      {onMinimize
        ? <button type="button" className="minimize" aria-label="Minimize window" onClick={onMinimize} />
        : <span className="minimize" />}
      {onToggleSize
        ? <button type="button" className="maximize" aria-label={expanded ? 'Restore window size' : 'Expand window'} onClick={onToggleSize} />
        : <span className="maximize" />}
    </div>
  );
};

export default WindowControls;
