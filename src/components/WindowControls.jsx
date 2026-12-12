import useWindowStore from '../store/window';

const WindowControls = ({ target }) => {
  const expanded = useWindowStore((state) => state.windows[target].isExpanded);
  const closeWindow = useWindowStore((state) => state.closeWindow);
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const toggleWindowSize = useWindowStore((state) => state.toggleWindowSize);

  return (
    <div id="window-controls">
      <button type="button" className="close" aria-label="Close window" onClick={() => closeWindow(target)} />
      <button type="button" className="minimize" aria-label="Minimize window" onClick={() => minimizeWindow(target)} />
      <button type="button" className="maximize" aria-label={expanded ? 'Restore window size' : 'Expand window'} onClick={() => toggleWindowSize(target)} />
    </div>
  );
};

export default WindowControls;
