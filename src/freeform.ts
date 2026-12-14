import type {
  CanvasGridStyle,
  CanvasPoint,
  CanvasStroke,
  CanvasTool,
  FreeformCanvasData,
} from "./types";

const FREEFORM_PALETTE = [
  { hex: "#1E1E24", label: "Tinta Carbón" },
  { hex: "#F4F5F7", label: "Blanco Tiza" },
  { hex: "#2563EB", label: "Azul Cobalto" },
  { hex: "#DC2626", label: "Rojo Carmesí" },
  { hex: "#059669", label: "Verde Esmeralda" },
  { hex: "#D97706", label: "Ámbar Cálido" },
  { hex: "#7C3AED", label: "Violeta Amatista" },
  { hex: "#DB2777", label: "Rosa Magenta" },
  { hex: "#FACC15", label: "Amarillo Flúor" },
  { hex: "#38BDF8", label: "Cian Celeste" },
];

const TOOL_DEFAULTS: Record<
  Exclude<CanvasTool, "pan">,
  { size: number; opacity: number; defaultColor?: string }
> = {
  pen: { size: 3.5, opacity: 1.0 },
  pencil: { size: 2.2, opacity: 0.72 },
  marker: { size: 8, opacity: 0.92 },
  highlighter: { size: 22, opacity: 0.36, defaultColor: "#FACC15" },
  dashed: { size: 3.5, opacity: 0.95 },
  eraser: { size: 24, opacity: 1.0 },
};

const SIZE_PRESETS = [
  { size: 2, label: "Extra fino (2px)" },
  { size: 4, label: "Fino (4px)" },
  { size: 8, label: "Medio (8px)" },
  { size: 16, label: "Grueso (16px)" },
  { size: 28, label: "Extra grueso (28px)" },
];

const FREEFORM_ICONS = {
  pan: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`,
  pen: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
  pencil: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
  marker: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5 4 4"/><path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m2 22 5.5-1.5L21.17 6.83a2.82 2.82 0 0 0-4-4L3.5 16.5Z"/></svg>`,
  highlighter: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>`,
  dashed: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c3-6 6-6 9 0s6 6 9 0" stroke-dasharray="3 3"/></svg>`,
  eraser: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>`,
  undo: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
  redo: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="1.2" fill="currentColor"/><circle cx="12" cy="6" r="1.2" fill="currentColor"/><circle cx="18" cy="6" r="1.2" fill="currentColor"/><circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/><circle cx="6" cy="18" r="1.2" fill="currentColor"/><circle cx="12" cy="18" r="1.2" fill="currentColor"/><circle cx="18" cy="18" r="1.2" fill="currentColor"/></svg>`,
  center: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  zoomIn: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  zoomOut: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
};

export function parseFreeformData(raw?: string | null): FreeformCanvasData {
  if (!raw || !raw.trim()) {
    return {
      strokes: [],
      viewport: { x: 0, y: 0, zoom: 1, grid: "dots" },
    };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<FreeformCanvasData>;
    const strokes = Array.isArray(parsed.strokes) ? parsed.strokes : [];
    const vp = parsed.viewport || { x: 0, y: 0, zoom: 1, grid: "dots" };
    return {
      strokes,
      viewport: {
        x: Number.isFinite(vp.x) ? vp.x : 0,
        y: Number.isFinite(vp.y) ? vp.y : 0,
        zoom: Number.isFinite(vp.zoom) ? Math.max(0.15, Math.min(5, vp.zoom)) : 1,
        grid: vp.grid || "dots",
      },
    };
  } catch {
    return {
      strokes: [],
      viewport: { x: 0, y: 0, zoom: 1, grid: "dots" },
    };
  }
}

export function countFreeformStrokes(raw?: string | null): number {
  const data = parseFreeformData(raw);
  return data.strokes.filter((s) => s.tool !== "eraser").length;
}

/**
 * Renderiza una miniatura SVG limpia de los trazos del lienzo para las tarjetas del panel Manager.
 */
export function renderFreeformThumbnailSvg(raw?: string | null): string {
  const data = parseFreeformData(raw);
  const visibleStrokes = data.strokes.filter(
    (s) => s.tool !== "eraser" && s.points && s.points.length > 0
  );
  if (visibleStrokes.length === 0) return "";

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const st of visibleStrokes) {
    for (const pt of st.points) {
      if (pt.x < minX) minX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y > maxY) maxY = pt.y;
    }
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY)) return "";

  const pad = 28;
  const vbX = minX - pad;
  const vbY = minY - pad;
  const vbW = Math.max(120, maxX - minX + pad * 2);
  const vbH = Math.max(75, maxY - minY + pad * 2);

  const paths = visibleStrokes
    .slice(-120)
    .map((st) => {
      const pts = st.points;
      if (pts.length === 1) {
        return `<circle cx="${pts[0].x.toFixed(1)}" cy="${pts[0].y.toFixed(
          1
        )}" r="${(st.size / 2).toFixed(1)}" fill="${st.color}" fill-opacity="${
          st.opacity
        }" />`;
      }
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const midX = ((prev.x + curr.x) / 2).toFixed(1);
        const midY = ((prev.y + curr.y) / 2).toFixed(1);
        d += ` Q ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} ${midX} ${midY}`;
      }
      const last = pts[pts.length - 1];
      d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
      const dash =
        st.tool === "dashed"
          ? `stroke-dasharray="${st.size * 2.2} ${st.size * 1.8}"`
          : "";
      const cap = st.tool === "highlighter" ? "square" : "round";
      return `<path d="${d}" fill="none" stroke="${st.color}" stroke-width="${st.size}" stroke-opacity="${st.opacity}" stroke-linecap="${cap}" stroke-linejoin="round" ${dash} />`;
    })
    .join("");

  return `<svg class="freeform-card-thumb-svg" viewBox="${vbX.toFixed(
    1
  )} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(
    1
  )}" preserveAspectRatio="xMidYMid meet">${paths}</svg>`;
}

export interface FreeformControllerOptions {
  container: HTMLElement;
  initialData?: string | null;
  isDarkTheme: boolean;
  onSave: (serializedJson: string) => void;
}

export interface FreeformController {
  destroy: () => void;
  updateData: (raw?: string | null, isDarkTheme?: boolean) => void;
}

export function mountFreeformCanvas(
  options: FreeformControllerOptions
): FreeformController {
  const { container, onSave } = options;
  let isDark = options.isDarkTheme;
  let state: FreeformCanvasData = parseFreeformData(options.initialData);

  let activeTool: CanvasTool = "pen";
  let currentColor = isDark ? "#F4F5F7" : "#1E1E24";
  let currentSize = TOOL_DEFAULTS.pen.size;
  let currentOpacity = TOOL_DEFAULTS.pen.opacity;
  let eraserMode: "stroke" | "pixel" = "stroke";
  let showInspector = false;

  const undoStack: CanvasStroke[][] = [];
  const redoStack: CanvasStroke[][] = [];

  let isSpacePressed = false;
  let isPanning = false;
  let isDrawing = false;
  let panStartScreen = { x: 0, y: 0 };
  let panStartViewport = { x: 0, y: 0 };
  let activeStroke: CanvasStroke | null = null;
  let pointerScreenPos: { x: number; y: number } | null = null;

  container.innerHTML = `
    <div class="freeform-stage" id="ff-stage">
      <!-- Lienzo HTML5 2D -->
      <canvas class="freeform-canvas" id="ff-canvas"></canvas>

      <!-- Píldora Superior Derecha: Zoom, Grilla, Centrar, Deshacer/Rehacer, Exportar -->
      <div class="ff-top-bar">
        <div class="ff-pill-group">
          <button class="ff-icon-btn" id="ff-btn-undo" title="Deshacer (Ctrl+Z)" disabled>${FREEFORM_ICONS.undo}</button>
          <button class="ff-icon-btn" id="ff-btn-redo" title="Rehacer (Ctrl+Y)" disabled>${FREEFORM_ICONS.redo}</button>
        </div>

        <div class="ff-pill-group">
          <button class="ff-icon-btn" id="ff-btn-zoom-out" title="Alejar">${FREEFORM_ICONS.zoomOut}</button>
          <button class="ff-zoom-readout" id="ff-btn-zoom-reset" title="Restablecer zoom (100%)">100%</button>
          <button class="ff-icon-btn" id="ff-btn-zoom-in" title="Acercar">${FREEFORM_ICONS.zoomIn}</button>
          <button class="ff-icon-btn" id="ff-btn-fit" title="Centrar en el dibujo">${FREEFORM_ICONS.center}</button>
        </div>

        <div class="ff-pill-group">
          <button class="ff-icon-btn" id="ff-btn-grid" title="Cambiar fondo (Puntos / Cuadrícula / Renglones / Liso)">${FREEFORM_ICONS.grid}</button>
          <button class="ff-icon-btn" id="ff-btn-export" title="Exportar dibujo como PNG">${FREEFORM_ICONS.download}</button>
          <button class="ff-icon-btn danger" id="ff-btn-clear" title="Limpiar todo el lienzo">${FREEFORM_ICONS.trash}</button>
        </div>
      </div>

      <!-- Popover flotante de Grosor, Opacidad y Color -->
      <div class="ff-inspector-popover" id="ff-inspector" style="display:none">
        <div class="ff-inspector-section">
          <div class="ff-inspector-header">
            <span>Grosor de trazo</span>
            <span class="ff-inspector-val" id="ff-size-label">${currentSize} px</span>
          </div>
          <div class="ff-size-row">
            <div class="ff-size-dots" id="ff-size-presets">
              ${SIZE_PRESETS.map(
                (p) => `
                <button class="ff-size-dot-btn" data-size-preset="${p.size}" title="${p.label}">
                  <span class="ff-size-dot" style="width:${Math.max(
                    4,
                    Math.min(18, p.size * 0.7)
                  )}px;height:${Math.max(4, Math.min(18, p.size * 0.7))}px"></span>
                </button>
              `
              ).join("")}
            </div>
            <input type="range" min="1" max="48" step="0.5" value="${currentSize}" class="ff-slider" id="ff-size-slider" />
          </div>
        </div>

        <div class="ff-inspector-section" id="ff-opacity-section">
          <div class="ff-inspector-header">
            <span>Opacidad / Flujo</span>
            <span class="ff-inspector-val" id="ff-opacity-label">${Math.round(
              currentOpacity * 100
            )}%</span>
          </div>
          <input type="range" min="0.1" max="1" step="0.05" value="${currentOpacity}" class="ff-slider" id="ff-opacity-slider" />
        </div>

        <div class="ff-inspector-section" id="ff-eraser-mode-section" style="display:none">
          <div class="ff-inspector-header">
            <span>Modo de borrador</span>
          </div>
          <div class="ff-segmented">
            <button class="ff-seg-btn active" data-eraser-mode="stroke">Borrar trazo entero</button>
            <button class="ff-seg-btn" data-eraser-mode="pixel">Goma libre</button>
          </div>
        </div>

        <div class="ff-inspector-section" id="ff-color-section">
          <div class="ff-inspector-header">
            <span>Paleta de tinta</span>
          </div>
          <div class="ff-color-grid" id="ff-color-grid">
            ${FREEFORM_PALETTE.map(
              (c) => `
              <button
                class="ff-color-swatch ${c.hex.toLowerCase() === currentColor.toLowerCase() ? "active" : ""}"
                data-ff-color="${c.hex}"
                title="${c.label}"
                style="background:${c.hex}"
              ></button>
            `
            ).join("")}
            <label class="ff-color-custom" title="Color personalizado">
              <input type="color" id="ff-custom-color" value="${currentColor}" />
              <span>+</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Dock Flotante Inferior Estilo Apple Freeform -->
      <div class="ff-bottom-dock">
        <div class="ff-dock-tools">
          <button class="ff-tool-btn" data-ff-tool="pan" title="Mover lienzo (Espacio + Arrastrar)">
            ${FREEFORM_ICONS.pan}
            <span class="ff-tool-label">Mover</span>
          </button>
          <button class="ff-tool-btn active" data-ff-tool="pen" title="Pluma Estilográfica Suave">
            ${FREEFORM_ICONS.pen}
            <span class="ff-tool-label">Pluma</span>
          </button>
          <button class="ff-tool-btn" data-ff-tool="pencil" title="Lápiz de Grafito para Bocetos">
            ${FREEFORM_ICONS.pencil}
            <span class="ff-tool-label">Lápiz</span>
          </button>
          <button class="ff-tool-btn" data-ff-tool="marker" title="Marcador / Fibrón Intenso">
            ${FREEFORM_ICONS.marker}
            <span class="ff-tool-label">Marcador</span>
          </button>
          <button class="ff-tool-btn" data-ff-tool="highlighter" title="Resaltador / Remarcador Translúcido">
            ${FREEFORM_ICONS.highlighter}
            <span class="ff-tool-label">Resaltar</span>
          </button>
          <button class="ff-tool-btn" data-ff-tool="dashed" title="Trazo Punteado para Conectores">
            ${FREEFORM_ICONS.dashed}
            <span class="ff-tool-label">Guiones</span>
          </button>
          <button class="ff-tool-btn" data-ff-tool="eraser" title="Goma de Borrar">
            ${FREEFORM_ICONS.eraser}
            <span class="ff-tool-label">Goma</span>
          </button>
        </div>

        <div class="ff-dock-divider"></div>

        <!-- Botón de muestra activa (Color + Grosor) que abre el Inspector -->
        <button class="ff-style-trigger" id="ff-btn-style" title="Ajustar color, grosor y opacidad">
          <span class="ff-style-color-ring" id="ff-active-color-dot" style="background:${currentColor}"></span>
          <span class="ff-style-size-badge" id="ff-active-size-badge">${currentSize}px</span>
        </button>
      </div>
    </div>
  `;

  const stageEl = container.querySelector("#ff-stage") as HTMLElement;
  const canvas = container.querySelector("#ff-canvas") as HTMLCanvasElement;
  const ctx = canvas.getContext("2d")!;

  // Canvas secundario en memoria para componer los trazos sin borrar el patrón de fondo con destination-out
  const inkCanvas = document.createElement("canvas");
  const inkCtx = inkCanvas.getContext("2d")!;

  const inspectorEl = container.querySelector("#ff-inspector") as HTMLElement;
  const undoBtn = container.querySelector("#ff-btn-undo") as HTMLButtonElement;
  const redoBtn = container.querySelector("#ff-btn-redo") as HTMLButtonElement;
  const zoomReadout = container.querySelector("#ff-btn-zoom-reset") as HTMLButtonElement;
  const activeColorDot = container.querySelector("#ff-active-color-dot") as HTMLElement;
  const activeSizeBadge = container.querySelector("#ff-active-size-badge") as HTMLElement;
  const sizeSlider = container.querySelector("#ff-size-slider") as HTMLInputElement;
  const sizeLabel = container.querySelector("#ff-size-label") as HTMLElement;
  const opacitySlider = container.querySelector("#ff-opacity-slider") as HTMLInputElement;
  const opacityLabel = container.querySelector("#ff-opacity-label") as HTMLElement;
  const opacitySection = container.querySelector("#ff-opacity-section") as HTMLElement;
  const colorSection = container.querySelector("#ff-color-section") as HTMLElement;
  const eraserModeSection = container.querySelector("#ff-eraser-mode-section") as HTMLElement;

  let saveDebounce: number | null = null;
  function emitSave() {
    if (saveDebounce) window.clearTimeout(saveDebounce);
    saveDebounce = window.setTimeout(() => {
      onSave(JSON.stringify(state));
    }, 180);
  }

  function pushUndoSnapshot() {
    undoStack.push(JSON.parse(JSON.stringify(state.strokes)));
    if (undoStack.length > 60) undoStack.shift();
    redoStack.length = 0;
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
  }

  function screenToWorld(sx: number, sy: number): CanvasPoint {
    return {
      x: (sx - state.viewport.x) / state.viewport.zoom,
      y: (sy - state.viewport.y) / state.viewport.zoom,
    };
  }

  function syncToolbarUI() {
    container.querySelectorAll("[data-ff-tool]").forEach((btn) => {
      const t = (btn as HTMLElement).dataset.ffTool as CanvasTool;
      btn.classList.toggle("active", t === activeTool);
    });

    const isEraser = activeTool === "eraser";
    const isPan = activeTool === "pan";

    stageEl.classList.toggle("cursor-pan", isPan || isSpacePressed);
    stageEl.classList.toggle("cursor-grabbing", isPanning);
    stageEl.classList.toggle("cursor-eraser", isEraser && !isSpacePressed);

    if (activeColorDot) {
      activeColorDot.style.background = isEraser
        ? "repeating-linear-gradient(45deg,#ef4444,#ef4444 4px,#fff 4px,#fff 8px)"
        : currentColor;
    }
    if (activeSizeBadge) {
      activeSizeBadge.textContent = `${Math.round(currentSize * 10) / 10}px`;
    }
    if (sizeSlider) sizeSlider.value = String(currentSize);
    if (sizeLabel) sizeLabel.textContent = `${Math.round(currentSize * 10) / 10} px`;
    if (opacitySlider) opacitySlider.value = String(currentOpacity);
    if (opacityLabel) opacityLabel.textContent = `${Math.round(currentOpacity * 100)}%`;

    if (opacitySection) opacitySection.style.display = isEraser ? "none" : "flex";
    if (colorSection) colorSection.style.display = isEraser ? "none" : "flex";
    if (eraserModeSection) eraserModeSection.style.display = isEraser ? "flex" : "none";

    container.querySelectorAll("[data-ff-color]").forEach((sw) => {
      const hex = (sw as HTMLElement).dataset.ffColor || "";
      sw.classList.toggle("active", hex.toLowerCase() === currentColor.toLowerCase());
    });

    container.querySelectorAll("[data-size-preset]").forEach((b) => {
      const sz = Number((b as HTMLElement).dataset.sizePreset);
      b.classList.toggle("active", Math.abs(sz - currentSize) < 0.8);
    });

    container.querySelectorAll("[data-eraser-mode]").forEach((b) => {
      const m = (b as HTMLElement).dataset.eraserMode;
      b.classList.toggle("active", m === eraserMode);
    });

    if (zoomReadout) {
      zoomReadout.textContent = `${Math.round(state.viewport.zoom * 100)}%`;
    }
  }

  function selectTool(tool: CanvasTool) {
    activeTool = tool;
    if (tool !== "pan") {
      const def = TOOL_DEFAULTS[tool];
      currentSize = def.size;
      currentOpacity = def.opacity;
      if (tool === "highlighter" && def.defaultColor) {
        // Si el usuario tenía carbón o blanco por defecto, cambiar al amarillo resaltador
        if (currentColor === "#1E1E24" || currentColor === "#F4F5F7") {
          currentColor = def.defaultColor;
        }
      } else if (
        tool !== "highlighter" &&
        currentColor === "#FACC15"
      ) {
        currentColor = isDark ? "#F4F5F7" : "#1E1E24";
      }
    }
    syncToolbarUI();
    requestRender();
  }

  function drawBackgroundGrid(width: number, height: number) {
    const { x: vx, y: vy, zoom, grid } = state.viewport;
    if (grid === "blank") return;

    // Paso adaptativo según el nivel de zoom para que nunca se sature
    let baseStep = 26;
    if (zoom < 0.45) baseStep = 52;
    else if (zoom > 2.2) baseStep = 13;

    const step = baseStep * zoom;
    const offsetX = ((vx % step) + step) % step;
    const offsetY = ((vy % step) + step) % step;

    ctx.save();
    if (grid === "dots") {
      ctx.fillStyle = isDark
        ? "rgba(255, 255, 255, 0.14)"
        : "rgba(35, 32, 24, 0.16)";
      const dotRadius = Math.max(0.9, Math.min(1.8, 1.15 * Math.sqrt(zoom)));
      for (let x = offsetX; x < width; x += step) {
        for (let y = offsetY; y < height; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (grid === "grid") {
      ctx.strokeStyle = isDark
        ? "rgba(255, 255, 255, 0.065)"
        : "rgba(35, 32, 24, 0.075)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = offsetX; x < width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y < height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    } else if (grid === "lines") {
      ctx.strokeStyle = isDark
        ? "rgba(255, 255, 255, 0.08)"
        : "rgba(35, 32, 24, 0.09)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = offsetY; y < height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawStrokeOnContext(
    targetCtx: CanvasRenderingContext2D,
    stroke: CanvasStroke
  ) {
    const pts = stroke.points;
    if (!pts || pts.length === 0) return;

    targetCtx.save();

    if (stroke.tool === "eraser") {
      targetCtx.globalCompositeOperation = "destination-out";
      targetCtx.globalAlpha = 1;
      targetCtx.strokeStyle = "rgba(0,0,0,1)";
      targetCtx.fillStyle = "rgba(0,0,0,1)";
      targetCtx.lineCap = "round";
      targetCtx.lineJoin = "round";
    } else {
      targetCtx.globalCompositeOperation = "source-over";
      targetCtx.globalAlpha = stroke.opacity;
      targetCtx.strokeStyle = stroke.color;
      targetCtx.fillStyle = stroke.color;
      targetCtx.lineCap = stroke.tool === "highlighter" ? "square" : "round";
      targetCtx.lineJoin = "round";
    }

    targetCtx.lineWidth = stroke.size;

    if (stroke.tool === "dashed") {
      targetCtx.setLineDash([stroke.size * 2.2, stroke.size * 1.7]);
    } else {
      targetCtx.setLineDash([]);
    }

    if (stroke.tool === "pencil") {
      // Efecto sutil de grafito con sombra suave del mismo tono
      targetCtx.shadowColor = stroke.color;
      targetCtx.shadowBlur = 0.8;
    }

    if (pts.length === 1) {
      targetCtx.beginPath();
      targetCtx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
      return;
    }

    targetCtx.beginPath();
    targetCtx.moveTo(pts[0].x, pts[0].y);

    for (let i = 1; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      const midX = (curr.x + next.x) / 2;
      const midY = (curr.y + next.y) / 2;
      targetCtx.quadraticCurveTo(curr.x, curr.y, midX, midY);
    }

    const last = pts[pts.length - 1];
    targetCtx.lineTo(last.x, last.y);
    targetCtx.stroke();

    // Segundo pase ligero desfasado para textura orgánica de lápiz de grafito
    if (stroke.tool === "pencil" && pts.length > 2) {
      targetCtx.globalAlpha = stroke.opacity * 0.32;
      targetCtx.lineWidth = Math.max(0.8, stroke.size * 0.65);
      targetCtx.beginPath();
      targetCtx.moveTo(pts[0].x + 0.45, pts[0].y - 0.35);
      for (let i = 1; i < pts.length - 1; i++) {
        const curr = pts[i];
        const next = pts[i + 1];
        const midX = (curr.x + next.x) / 2 + 0.45;
        const midY = (curr.y + next.y) / 2 - 0.35;
        targetCtx.quadraticCurveTo(curr.x + 0.45, curr.y - 0.35, midX, midY);
      }
      targetCtx.stroke();
    }

    targetCtx.restore();
  }

  let rafId: number | null = null;
  function requestRender() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      renderFrame();
    });
  }

  function renderFrame() {
    const rect = stageEl.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      inkCanvas.width = canvas.width;
      inkCanvas.height = canvas.height;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // 1. Dibujar fondo infinito (puntos, cuadrícula o renglones)
    drawBackgroundGrid(w, h);

    // 2. Dibujar todos los trazos en inkCanvas para que la goma solo borre tinta y nunca el fondo
    inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inkCtx.clearRect(0, 0, w, h);
    inkCtx.save();
    inkCtx.translate(state.viewport.x, state.viewport.y);
    inkCtx.scale(state.viewport.zoom, state.viewport.zoom);

    for (const stroke of state.strokes) {
      drawStrokeOnContext(inkCtx, stroke);
    }
    if (activeStroke) {
      drawStrokeOnContext(inkCtx, activeStroke);
    }
    inkCtx.restore();

    // 3. Volcar la capa de tinta sobre el lienzo principal
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(inkCanvas, 0, 0);
    ctx.restore();

    // 4. Si está activa la goma o marcador, mostrar aro guía del tamaño del puntero
    if (
      pointerScreenPos &&
      !isPanning &&
      !isSpacePressed &&
      activeTool !== "pan"
    ) {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const radius = Math.max(3, (currentSize * state.viewport.zoom) / 2);
      ctx.beginPath();
      ctx.arc(pointerScreenPos.x, pointerScreenPos.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle =
        activeTool === "eraser"
          ? "rgba(239, 68, 68, 0.75)"
          : isDark
          ? "rgba(255, 255, 255, 0.45)"
          : "rgba(0, 0, 0, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }
  }

  /**
   * Comprueba si el punto en coordenadas del mundo toca algún trazo existente y lo elimina (Borrador de trazos).
   */
  function eraseStrokesNearPoint(worldPt: CanvasPoint): boolean {
    const threshold = Math.max(8, currentSize * 0.75) / state.viewport.zoom;
    let removedAny = false;

    for (let i = state.strokes.length - 1; i >= 0; i--) {
      const st = state.strokes[i];
      if (st.tool === "eraser") continue;
      const hitRadius = threshold + st.size * 0.5;
      const hitRadiusSq = hitRadius * hitRadius;

      let hit = false;
      for (const pt of st.points) {
        const dx = pt.x - worldPt.x;
        const dy = pt.y - worldPt.y;
        if (dx * dx + dy * dy <= hitRadiusSq) {
          hit = true;
          break;
        }
      }
      if (hit) {
        if (!removedAny && !isDrawing) {
          pushUndoSnapshot();
        }
        state.strokes.splice(i, 1);
        removedAny = true;
      }
    }
    return removedAny;
  }

  function applyZoomAtPoint(newZoom: number, screenX: number, screenY: number) {
    const clamped = Math.max(0.2, Math.min(4.0, newZoom));
    const worldBefore = screenToWorld(screenX, screenY);
    state.viewport.zoom = clamped;
    state.viewport.x = screenX - worldBefore.x * clamped;
    state.viewport.y = screenY - worldBefore.y * clamped;
    syncToolbarUI();
    requestRender();
    emitSave();
  }

  function fitViewportToStrokes() {
    const visible = state.strokes.filter(
      (s) => s.tool !== "eraser" && s.points.length > 0
    );
    if (visible.length === 0) {
      state.viewport.x = 0;
      state.viewport.y = 0;
      state.viewport.zoom = 1;
      syncToolbarUI();
      requestRender();
      emitSave();
      return;
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const st of visible) {
      for (const pt of st.points) {
        if (pt.x < minX) minX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y > maxY) maxY = pt.y;
      }
    }

    const rect = stageEl.getBoundingClientRect();
    const pad = 64;
    const contentW = Math.max(80, maxX - minX);
    const contentH = Math.max(80, maxY - minY);
    const availW = Math.max(120, rect.width - pad * 2);
    const availH = Math.max(120, rect.height - pad * 2);

    const targetZoom = Math.max(
      0.35,
      Math.min(1.75, Math.min(availW / contentW, availH / contentH))
    );
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    state.viewport.zoom = targetZoom;
    state.viewport.x = rect.width / 2 - centerX * targetZoom;
    state.viewport.y = rect.height / 2 - centerY * targetZoom;
    syncToolbarUI();
    requestRender();
    emitSave();
  }

  function exportCanvasAsPng() {
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tCtx = tempCanvas.getContext("2d")!;

    tCtx.fillStyle = isDark ? "#1A1B1E" : "#FAF6E9";
    tCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tCtx.drawImage(canvas, 0, 0);

    const dataUrl = tempCanvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `freeform-${new Date().toISOString().slice(0, 10)}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  // Eventos de Puntero (Mouse, Stylus, Touch)
  let strokeEraseSnapshotTaken = false;

  canvas.addEventListener("pointerdown", (e: PointerEvent) => {
    if (showInspector) {
      showInspector = false;
      inspectorEl.style.display = "none";
    }

    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    pointerScreenPos = { x: sx, y: sy };

    canvas.setPointerCapture(e.pointerId);

    // Botón central del ratón, tecla Espacio o herramienta "pan" -> Desplazar lienzo infinito
    if (e.button === 1 || isSpacePressed || activeTool === "pan") {
      isPanning = true;
      panStartScreen = { x: e.clientX, y: e.clientY };
      panStartViewport = { x: state.viewport.x, y: state.viewport.y };
      syncToolbarUI();
      return;
    }

    if (e.button !== 0) return;

    const worldPt = screenToWorld(sx, sy);

    // Si es borrador de trazos enteros
    if (activeTool === "eraser" && eraserMode === "stroke") {
      strokeEraseSnapshotTaken = false;
      const hitBefore = state.strokes.length;
      pushUndoSnapshot();
      strokeEraseSnapshotTaken = true;
      eraseStrokesNearPoint(worldPt);
      if (state.strokes.length !== hitBefore) {
        emitSave();
      }
      isDrawing = true;
      requestRender();
      return;
    }

    isDrawing = true;
    activeStroke = {
      id: crypto.randomUUID(),
      tool: activeTool,
      color: currentColor,
      size: currentSize,
      opacity: currentOpacity,
      points: [{ x: worldPt.x, y: worldPt.y, p: e.pressure || 0.5 }],
    };
    requestRender();
  });

  canvas.addEventListener("pointermove", (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    pointerScreenPos = { x: sx, y: sy };

    if (isPanning) {
      state.viewport.x = panStartViewport.x + (e.clientX - panStartScreen.x);
      state.viewport.y = panStartViewport.y + (e.clientY - panStartScreen.y);
      requestRender();
      return;
    }

    if (!isDrawing) {
      requestRender();
      return;
    }

    const worldPt = screenToWorld(sx, sy);

    if (activeTool === "eraser" && eraserMode === "stroke") {
      if (eraseStrokesNearPoint(worldPt)) {
        emitSave();
      }
      requestRender();
      return;
    }

    if (!activeStroke) return;
    const pts = activeStroke.points;
    const last = pts[pts.length - 1];
    const distSq = (worldPt.x - last.x) ** 2 + (worldPt.y - last.y) ** 2;
    const minStep = (1.3 / state.viewport.zoom) ** 2;

    if (distSq >= minStep) {
      pts.push({ x: worldPt.x, y: worldPt.y, p: e.pressure || 0.5 });
      requestRender();
    }
  });

  const finishPointer = (e: PointerEvent) => {
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    if (isPanning) {
      isPanning = false;
      syncToolbarUI();
      emitSave();
      requestRender();
      return;
    }

    if (isDrawing) {
      isDrawing = false;
      if (activeStroke && activeStroke.points.length > 0) {
        pushUndoSnapshot();
        state.strokes.push(activeStroke);
        activeStroke = null;
        emitSave();
      } else if (
        activeTool === "eraser" &&
        eraserMode === "stroke" &&
        strokeEraseSnapshotTaken
      ) {
        // Si no se borró nada durante el arrastre, revertir el snapshot vacío
        const lastSnap = undoStack[undoStack.length - 1];
        if (lastSnap && lastSnap.length === state.strokes.length) {
          undoStack.pop();
          updateHistoryButtons();
        }
      }
      strokeEraseSnapshotTaken = false;
      requestRender();
    }
  };

  canvas.addEventListener("pointerup", finishPointer);
  canvas.addEventListener("pointercancel", finishPointer);
  canvas.addEventListener("pointerleave", () => {
    pointerScreenPos = null;
    requestRender();
  });

  // Rueda del ratón / Touchpad: Pan libre o Ctrl+Rueda para Zoom suave
  canvas.addEventListener(
    "wheel",
    (e: WheelEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      if (e.ctrlKey || e.metaKey) {
        const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
        applyZoomAtPoint(state.viewport.zoom * zoomFactor, sx, sy);
      } else {
        // Si el usuario gira la rueda normal, hacer zoom suave; si usa touchpad con deltaX/deltaY o Shift, desplazar
        if (Math.abs(e.deltaX) > 0 || e.shiftKey) {
          state.viewport.x -= e.deltaX || e.deltaY;
          state.viewport.y -= e.shiftKey ? 0 : e.deltaY;
          requestRender();
          emitSave();
        } else {
          const zoomFactor = e.deltaY < 0 ? 1.1 : 0.91;
          applyZoomAtPoint(state.viewport.zoom * zoomFactor, sx, sy);
        }
      }
    },
    { passive: false }
  );

  // Botones de herramientas en el Dock inferior
  container.querySelectorAll("[data-ff-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tool = (btn as HTMLElement).dataset.ffTool as CanvasTool;
      if (tool === activeTool && tool !== "pan") {
        // Si pulsa de nuevo la herramienta activa, abrir/cerrar el inspector de grosor y color
        showInspector = !showInspector;
        inspectorEl.style.display = showInspector ? "flex" : "none";
      } else {
        selectTool(tool);
      }
    });
  });

  // Botón del disparador de estilo (color + grosor)
  container.querySelector("#ff-btn-style")?.addEventListener("click", (e) => {
    e.stopPropagation();
    showInspector = !showInspector;
    inspectorEl.style.display = showInspector ? "flex" : "none";
  });

  // Presets de grosor
  container.querySelectorAll("[data-size-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSize = Number((btn as HTMLElement).dataset.sizePreset);
      if (activeTool !== "pan") {
        TOOL_DEFAULTS[activeTool].size = currentSize;
      }
      syncToolbarUI();
    });
  });

  sizeSlider?.addEventListener("input", () => {
    currentSize = parseFloat(sizeSlider.value);
    if (activeTool !== "pan") {
      TOOL_DEFAULTS[activeTool].size = currentSize;
    }
    syncToolbarUI();
  });

  opacitySlider?.addEventListener("input", () => {
    currentOpacity = parseFloat(opacitySlider.value);
    if (activeTool !== "pan") {
      TOOL_DEFAULTS[activeTool].opacity = currentOpacity;
    }
    syncToolbarUI();
  });

  // Modo de goma (Trazo entero vs Goma libre)
  container.querySelectorAll("[data-eraser-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      eraserMode = (btn as HTMLElement).dataset.eraserMode as "stroke" | "pixel";
      syncToolbarUI();
    });
  });

  // Selección de color
  container.querySelectorAll("[data-ff-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentColor = (btn as HTMLElement).dataset.ffColor || "#1E1E24";
      if (activeTool === "eraser" || activeTool === "pan") {
        activeTool = "pen";
      }
      syncToolbarUI();
    });
  });

  const customColorInput = container.querySelector(
    "#ff-custom-color"
  ) as HTMLInputElement | null;
  customColorInput?.addEventListener("input", () => {
    currentColor = customColorInput.value;
    if (activeTool === "eraser" || activeTool === "pan") {
      activeTool = "pen";
    }
    syncToolbarUI();
  });

  // Barra superior: Deshacer / Rehacer / Zoom / Fondo / Exportar / Limpiar
  const performUndo = () => {
    if (undoStack.length === 0) return;
    redoStack.push(JSON.parse(JSON.stringify(state.strokes)));
    state.strokes = undoStack.pop()!;
    updateHistoryButtons();
    requestRender();
    emitSave();
  };

  const performRedo = () => {
    if (redoStack.length === 0) return;
    undoStack.push(JSON.parse(JSON.stringify(state.strokes)));
    state.strokes = redoStack.pop()!;
    updateHistoryButtons();
    requestRender();
    emitSave();
  };

  undoBtn?.addEventListener("click", performUndo);
  redoBtn?.addEventListener("click", performRedo);

  container.querySelector("#ff-btn-zoom-in")?.addEventListener("click", () => {
    const rect = stageEl.getBoundingClientRect();
    applyZoomAtPoint(state.viewport.zoom * 1.2, rect.width / 2, rect.height / 2);
  });

  container.querySelector("#ff-btn-zoom-out")?.addEventListener("click", () => {
    const rect = stageEl.getBoundingClientRect();
    applyZoomAtPoint(state.viewport.zoom / 1.2, rect.width / 2, rect.height / 2);
  });

  zoomReadout?.addEventListener("click", () => {
    const rect = stageEl.getBoundingClientRect();
    applyZoomAtPoint(1, rect.width / 2, rect.height / 2);
  });

  container.querySelector("#ff-btn-fit")?.addEventListener("click", () => {
    fitViewportToStrokes();
  });

  container.querySelector("#ff-btn-grid")?.addEventListener("click", () => {
    const order: CanvasGridStyle[] = ["dots", "grid", "lines", "blank"];
    const nextIdx = (order.indexOf(state.viewport.grid) + 1) % order.length;
    state.viewport.grid = order[nextIdx];
    requestRender();
    emitSave();
  });

  container.querySelector("#ff-btn-export")?.addEventListener("click", () => {
    exportCanvasAsPng();
  });

  container.querySelector("#ff-btn-clear")?.addEventListener("click", () => {
    if (state.strokes.length === 0) return;
    pushUndoSnapshot();
    state.strokes = [];
    requestRender();
    emitSave();
  });

  // Atajos de teclado (Espacio para mover, Ctrl+Z / Ctrl+Y)
  const onKeyDown = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.code === "Space" && !isSpacePressed) {
      isSpacePressed = true;
      syncToolbarUI();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) performRedo();
      else performUndo();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
      e.preventDefault();
      performRedo();
    }
  };

  const onKeyUp = (e: KeyboardEvent) => {
    if (e.code === "Space") {
      isSpacePressed = false;
      syncToolbarUI();
    }
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  const resizeObserver = new ResizeObserver(() => {
    requestRender();
  });
  resizeObserver.observe(stageEl);

  syncToolbarUI();
  requestRender();

  return {
    destroy() {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      resizeObserver.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    },
    updateData(raw?: string | null, newIsDark?: boolean) {
      if (typeof newIsDark === "boolean") {
        isDark = newIsDark;
      }
      if (!isDrawing && !isPanning) {
        state = parseFreeformData(raw);
        syncToolbarUI();
        requestRender();
      }
    },
  };
}

