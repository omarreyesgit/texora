// Punto de entrada: conecta la muestra editable con el informe y los botones.

import type { Segment } from './analysis/types';
import { collectSegments } from './analysis/segments';
import { cssForAll } from './export/css';
import { renderReport } from './report/render';
import { copyWithFeedback } from './utils/clipboard';

const ANALYSIS_DELAY_MS = 120;

const editor = document.getElementById('editor') as HTMLDivElement;
const clearBtn = document.getElementById('clearBtn') as HTMLButtonElement;
const charCount = document.getElementById('charCount') as HTMLSpanElement;
const reportBody = document.getElementById('reportBody') as HTMLDivElement;
const copyAllBtn = document.getElementById('copyAllBtn') as HTMLButtonElement;

/** Fragmentos del último análisis, para el botón «Copiar CSS». */
let currentSegments: Segment[] = [];

function analyze() {
  currentSegments = renderReport(reportBody, collectSegments(editor));
  copyAllBtn.hidden = currentSegments.length === 0;
}

let debounceTimer: number | undefined;
function scheduleAnalysis() {
  window.clearTimeout(debounceTimer);
  debounceTimer = window.setTimeout(analyze, ANALYSIS_DELAY_MS);
}

function updateEmptyState() {
  const hasContent = editor.textContent && editor.textContent.trim().length > 0;
  editor.setAttribute('data-empty', hasContent ? 'false' : 'true');
  const count = editor.textContent ? editor.textContent.length : 0;
  charCount.textContent = `${count} carácter${count === 1 ? '' : 'es'}`;
}

editor.addEventListener('input', () => {
  updateEmptyState();
  scheduleAnalysis();
});

editor.addEventListener('paste', () => {
  // Deja que el navegador inserte el HTML pegado con su formato original;
  // el análisis se dispara igualmente por el evento 'input' posterior.
  window.setTimeout(() => {
    updateEmptyState();
    scheduleAnalysis();
  }, 0);
});

clearBtn.addEventListener('click', () => {
  editor.innerHTML = '';
  updateEmptyState();
  analyze();
  editor.focus();
});

copyAllBtn.addEventListener('click', () => {
  if (currentSegments.length) copyWithFeedback(copyAllBtn, cssForAll(currentSegments));
});

updateEmptyState();
