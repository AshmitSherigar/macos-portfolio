import { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { WindowControls } from '../components';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import WindowWrapper from '../hoc/WindowWrapper';

const resumeUrl = `${import.meta.env.BASE_URL}files/resume.pdf`;

const Resume = ({ isOpen }) => {
  const [renderer, setRenderer] = useState(null);
  const viewerRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [pdfError, setPdfError] = useState(false);

  useEffect(() => {
    if (!isOpen || renderer) return;
    let active = true;
    import('react-pdf').then((module) => {
      if (!active) return;
      module.pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url,
      ).toString();
      setRenderer(module);
    }).catch(() => {
      if (active) setPdfError(true);
    });
    return () => { active = false; };
  }, [isOpen, renderer]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return undefined;

    const updateWidth = (width) => {
      const availableWidth = Math.max(0, Math.floor(width));
      setPageWidth((currentWidth) => currentWidth === availableWidth ? currentWidth : availableWidth);
    };

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(([entry]) => updateWidth(entry.contentRect.width));
      observer.observe(viewer);
      return () => observer.disconnect();
    }

    const updateFromWindow = () => updateWidth(viewer.clientWidth);
    window.addEventListener('resize', updateFromWindow);
    window.requestAnimationFrame(updateFromWindow);
    return () => window.removeEventListener('resize', updateFromWindow);
  }, []);

  const { Document, Page } = renderer ?? {};

  return (
    <div className="resume-layout">
      <div id="window-header" className="resume-toolbar">
        <WindowControls target="resume" />
        <h2>Resume.pdf</h2>
        <div className="resume-actions">
          <a href={resumeUrl} download title="Download original PDF" aria-label="Download resume">
            <Download className="icon" />
          </a>
          <a href={resumeUrl} target="_blank" rel="noreferrer" title="Open original PDF" aria-label="Open original PDF">
            <ExternalLink className="icon" />
          </a>
        </div>
      </div>
      <div className="resume-viewer-content" ref={viewerRef}>
        {pdfError ? (
          <div className="resume-state" role="alert">
            <p>The resume preview couldn’t be loaded.</p>
            <a href={resumeUrl} target="_blank" rel="noreferrer">Open the original PDF</a>
          </div>
        ) : !isOpen || !renderer || pageWidth < 1 ? (
          <div className="resume-state" role="status">Preparing document preview…</div>
        ) : (
          <Document
            file={resumeUrl}
            onLoadSuccess={({ numPages: loadedPages }) => {
              setNumPages(loadedPages);
              setPdfError(false);
            }}
            onSourceError={() => setPdfError(true)}
            onLoadError={() => setPdfError(true)}
            loading={<div className="resume-state" role="status">Loading resume…</div>}
            error={<div className="resume-state" role="alert">The resume preview couldn’t be loaded. Use the open or download controls.</div>}
            className="resume-document"
          >
            {Array.from({ length: numPages }, (_, index) => (
              <Page
                key={`resume-page-${index + 1}`}
                onRenderError={() => setPdfError(true)}
                pageNumber={index + 1}
                width={pageWidth}
                devicePixelRatio={Math.min(window.devicePixelRatio || 1, 2)}
                renderTextLayer
                renderAnnotationLayer
                loading={<div className="resume-page-loading" role="status">Rendering page {index + 1}…</div>}
              />
            ))}
          </Document>
        )}
      </div>
    </div>
  );
};

const ResumeWindow = WindowWrapper(Resume, 'resume');
export default ResumeWindow;
