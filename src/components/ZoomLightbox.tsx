import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Maximize2, Minus, Plus, RotateCcw, X, ZoomIn } from 'lucide-react';
import { RichMathText } from './RichMathText';

interface ZoomPayload {
  title: string;
  caption?: string;
  keyTakeaway?: string;
  content: React.ReactNode;
}

interface ZoomContextValue {
  openZoom: (payload: ZoomPayload) => void;
  closeZoom: () => void;
}

const ZoomContext = createContext<ZoomContextValue | null>(null);

export const useZoom = (): ZoomContextValue => {
  const ctx = useContext(ZoomContext);
  if (!ctx) {
    return {
      openZoom: () => undefined,
      closeZoom: () => undefined,
    };
  }
  return ctx;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.5;

export const ZoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [payload, setPayload] = useState<ZoomPayload | null>(null);
  const [zoom, setZoom] = useState(1.25);

  const closeZoom = useCallback(() => {
    setPayload(null);
    setZoom(1.25);
  }, []);

  const openZoom = useCallback((next: ZoomPayload) => {
    setPayload(next);
    setZoom(1.25);
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 100) / 100));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 100) / 100));
  }, []);

  const resetZoom = useCallback(() => setZoom(1), []);

  useEffect(() => {
    if (!payload) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeZoom();
      else if (e.key === '+' || e.key === '=') zoomIn();
      else if (e.key === '-' || e.key === '_') zoomOut();
      else if (e.key === '0') resetZoom();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [payload, closeZoom, zoomIn, zoomOut, resetZoom]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      if (e.deltaY < 0) zoomIn();
      else zoomOut();
    }
  };

  return (
    <ZoomContext.Provider value={{ openZoom, closeZoom }}>
      {children}
      {payload && (
        <div
          className="no-print fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 md:p-6"
          onClick={closeZoom}
          role="dialog"
          aria-modal="true"
          aria-label={payload.title}
        >
          <div
            className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="px-4 md:px-6 py-3.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h4 className="text-sm md:text-base font-semibold text-slate-900 truncate">
                  {payload.title}
                </h4>
                {payload.caption && (
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    <RichMathText text={payload.caption} />
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  className="p-1.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  aria-label="Zoom out"
                  title="Zoom out (−)"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-[52px] text-center text-xs font-semibold text-slate-800 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  className="p-1.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  aria-label="Zoom in"
                  title="Zoom in (+)"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  className="p-1.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer ml-0.5"
                  aria-label="Reset zoom"
                  title="Reset zoom (0)"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={closeZoom}
                  className="p-1.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 cursor-pointer ml-1.5"
                  aria-label="Close zoom view"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Vector Zoom Canvas (resizes container width so SVGs re-render crisp!) */}
            <div
              className="flex-1 overflow-auto bg-slate-100/70 p-4 md:p-6"
              onWheel={handleWheel}
            >
              <div
                className="mx-auto bg-white border border-slate-200 rounded-lg p-3 md:p-5 shadow-sm transition-[width] duration-150"
                style={{ width: `${Math.round(zoom * 680)}px`, maxWidth: 'none' }}
              >
                {payload.content}
              </div>
            </div>

            {/* Footer takeaway / controls hint */}
            <div className="px-4 md:px-6 py-2.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 shrink-0">
              <div className="min-w-0">
                {payload.keyTakeaway ? (
                  <span>
                    <strong className="text-[#1E3A8A]">Key Takeaway:</strong>{' '}
                    <RichMathText text={payload.keyTakeaway} />
                  </span>
                ) : (
                  <span>Vector diagram stays sharp at up to 350% zoom.</span>
                )}
              </div>
              <span className="text-[11px] text-slate-400 shrink-0">
                Scroll to pan · Keys: + / − / 0 / Esc
              </span>
            </div>
          </div>
        </div>
      )}
    </ZoomContext.Provider>
  );
};

interface ZoomableFrameProps {
  title: string;
  caption?: string;
  keyTakeaway?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Click-to-zoom wrapper for any vector graph, physics schematic, or organic reaction diagram.
 * Completely invisible in print output; displays a subtle magnifying glass icon on screen.
 */
export const ZoomableFrame: React.FC<ZoomableFrameProps> = ({
  title,
  caption,
  keyTakeaway,
  className = '',
  children,
}) => {
  const { openZoom } = useZoom();

  const handleOpen = () => {
    openZoom({ title, caption, keyTakeaway, content: children });
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      className={`group relative cursor-zoom-in transition-all hover:border-[#1E3A8A]/60 hover:shadow-sm ${className}`}
      title="Click to zoom diagram"
    >
      {children}
      <span className="no-print pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded bg-white/95 border border-slate-200 px-1.5 py-1 text-[10px] font-medium text-slate-600 shadow-xs opacity-80 group-hover:opacity-100 group-hover:text-[#1E3A8A] group-hover:border-[#1E3A8A]/40 transition-opacity">
        <Maximize2 className="w-3 h-3 hidden sm:inline" />
        <ZoomIn className="w-3 h-3 sm:hidden" />
        <span className="hidden sm:inline">Zoom</span>
      </span>
    </div>
  );
};
