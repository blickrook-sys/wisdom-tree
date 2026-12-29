import type { StorageData } from '../types';

export const exportToJSON = (data: StorageData): void => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `wisdom-tree-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const importFromJSON = (file: File): Promise<StorageData | null> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const data = JSON.parse(json) as StorageData;
        resolve(data);
      } catch {
        resolve(null);
      }
    };
    reader.onerror = () => resolve(null);
    reader.readAsText(file);
  });
};

export const generateQuoteCardSVG = (
  quote: string,
  author: string,
  concept: string
): string => {
  const width = 800;
  const height = 450;
  const padding = 60;
  const maxTextWidth = width - padding * 2;

  const escapedQuote = quote
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const escapedAuthor = author
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const escapedConcept = concept
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500&family=Plus+Jakarta+Sans:wght@400;500&display=swap');
      .quote-text { font-family: 'Fraunces', Georgia, serif; font-size: 28px; font-weight: 500; line-height: 1.4; fill: #1D211E; }
      .author-text { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 16px; font-weight: 600; fill: #3A5A4A; }
      .concept-text { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; font-size: 14px; fill: #666B64; }
      .accent-line { stroke: #3A5A4A; stroke-width: 3; }
      .decoration { fill: #B36B2B; opacity: 0.6; }
    </style>
  </def>
  <rect width="${width}" height="${height}" fill="#F3EFE6"/>
  <rect x="0" y="0" width="${width}" height="8" fill="#3A5A4A"/>
  <rect x="0" y="${height - 8}" width="${width}" height="8" fill="#B36B2B"/>
  <path class="accent-line" d="M${padding} ${padding + 40} L${padding + 80} ${padding + 40}"/>
  <text x="${width / 2}" y="${padding + 40}" text-anchor="middle" class="concept-text" style="font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Wisdom Tree — Field Atlas</text>
  <text x="${padding}" y="${height / 2 - 20}" class="quote-text" style="font-size: 26px;">
    <tspan x="${padding}" dy="0">${wrapText(escapedQuote, maxTextWidth, 26, 'Fraunces').join('</tspan><tspan x="' + padding + '" dy="1.4em">')}</tspan>
  </text>
  <text x="${padding}" y="${height - padding - 30}" class="author-text">— ${escapedAuthor}</text>
  <text x="${padding}" y="${height - padding - 10}" class="concept-text">${escapedConcept}</text>
  <circle class="decoration" cx="${width - padding}" cy="${height - padding}" r="30"/>
  <circle class="decoration" cx="${width - padding - 15}" cy="${height - padding - 15}" r="12"/>
  <circle class="decoration" cx="${width - padding + 10}" cy="${height - padding - 25}" r="8"/>
</svg>`;
};

function wrapText(text: string, maxWidth: number, fontSize: number, fontFamily: string): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = `${fontSize}px "${fontFamily}"`;

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export const downloadQuoteCardPNG = async (
  quote: string,
  author: string,
  concept: string,
  filename: string = 'wisdom-tree-quote.png'
): Promise<void> => {
  const svg = generateQuoteCardSVG(quote, author, concept);
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 450;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);

    canvas.toBlob((pngBlob) => {
      if (pngBlob) {
        const pngUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(pngUrl);
      }
    }, 'image/png');
  };
  img.src = url;
};