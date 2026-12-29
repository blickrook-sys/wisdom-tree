import { downloadQuoteCardPNG } from './exportUtils';

interface QuoteCardData {
  quote: string;
  author: string;
  concept: string;
}

export const createQuoteCard = (data: QuoteCardData): string => {
  const { quote, author, concept } = data;
  const width = 800;
  const height = 450;
  const padding = 60;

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
  </defs>
  <rect width="${width}" height="${height}" fill="#F3EFE6"/>
  <rect x="0" y="0" width="${width}" height="8" fill="#3A5A4A"/>
  <rect x="0" y="${height - 8}" width="${width}" height="8" fill="#B36B2B"/>
  <path class="accent-line" d="M${padding} ${padding + 40} L${padding + 80} ${padding + 40}"/>
  <text x="${width / 2}" y="${padding + 40}" text-anchor="middle" class="concept-text" style="font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Wisdom Tree — Field Atlas</text>
  <foreignObject x="${padding}" y="${height / 2 - 60}" width="${width - padding * 2}" height="180">
    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: 'Fraunces', Georgia, serif; font-size: 26px; font-weight: 500; line-height: 1.4; color: #1D211E; text-align: left; overflow: hidden;">
      ${escapedQuote}
    </div>
  </foreignObject>
  <text x="${padding}" y="${height - padding - 30}" class="author-text">— ${escapedAuthor}</text>
  <text x="${padding}" y="${height - padding - 10}" class="concept-text">${escapedConcept}</text>
  <circle class="decoration" cx="${width - padding}" cy="${height - padding}" r="30"/>
  <circle class="decoration" cx="${width - padding - 15}" cy="${height - padding - 15}" r="12"/>
  <circle class="decoration" cx="${width - padding + 10}" cy="${height - padding - 25}" r="8"/>
</svg>`;
};

export const downloadQuoteCard = async (data: QuoteCardData): Promise<void> => {
  await downloadQuoteCardPNG(data.quote, data.author, data.concept, `wisdom-tree-${data.author.toLowerCase().replace(/\s+/g, '-')}-quote.png`);
};