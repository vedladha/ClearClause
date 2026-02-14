import { pdfjs } from 'react-pdf';
import type { PageText } from './types';

// Worker is set up in main.tsx

export async function extractTextFromPDF(file: File): Promise<PageText[]> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const pages: PageText[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items
      .filter((item): item is Extract<typeof item, { str: string }> => 'str' in item)
      .map((item) => (item as any).str)
      .join(' ');
    pages.push({ text, pageNumber: i });
  }

  return pages;
}

export async function extractTextFromDOCX(file: File): Promise<PageText[]> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.default.extractRawText({ arrayBuffer });
  const text = result.value;

  // Split into ~3000 char "pages" since DOCX has no real page concept
  const pageSize = 3000;
  const pages: PageText[] = [];
  for (let i = 0; i < text.length; i += pageSize) {
    pages.push({ text: text.substring(i, i + pageSize), pageNumber: pages.length + 1 });
  }
  if (pages.length === 0) pages.push({ text, pageNumber: 1 });

  return pages;
}

export function extractText(file: File): Promise<PageText[]> {
  if (file.name.toLowerCase().endsWith('.docx')) {
    return extractTextFromDOCX(file);
  }
  return extractTextFromPDF(file);
}
