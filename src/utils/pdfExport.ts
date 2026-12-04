import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function exportReportPagesToPdf(
  pageElements: (HTMLElement | null)[],
  fileName: string
): Promise<void> {
  const validPages = pageElements.filter((el): el is HTMLElement => el !== null);
  if (validPages.length === 0) {
    throw new Error('Konten laporan PDF belum siap dirender.');
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidthMm = pdf.internal.pageSize.getWidth();
  const pageHeightMm = pdf.internal.pageSize.getHeight();
  const marginX = 8;
  const marginY = 8;
  const maxContentWidth = pageWidthMm - marginX * 2;
  const maxContentHeight = pageHeightMm - marginY * 2;

  for (let i = 0; i < validPages.length; i++) {
    const element = validPages[i];

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#FFFFFF',
      logging: false,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
      onclone: (clonedDoc) => {
        // Strip external/Tailwind v4 stylesheets containing oklch()/lab() color functions
        // that html2canvas 1.4.1 cannot parse; the report uses explicit inline hex styles.
        const styleNodes = clonedDoc.querySelectorAll('style, link[rel="stylesheet"]');
        styleNodes.forEach((node) => node.remove());

        const resetStyle = clonedDoc.createElement('style');
        resetStyle.textContent = `
          *, *::before, *::after {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            padding: 0;
            background: #ffffff;
            color: #0f172a;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
            -webkit-font-smoothing: antialiased;
          }
          table {
            border-collapse: collapse;
          }
        `;
        clonedDoc.head.appendChild(resetStyle);
      },
    });

    const imgData = canvas.toDataURL('image/png', 1.0);
    const aspectRatio = canvas.height / Math.max(1, canvas.width);

    let renderWidth = maxContentWidth;
    let renderHeight = renderWidth * aspectRatio;

    if (renderHeight > maxContentHeight) {
      renderHeight = maxContentHeight;
      renderWidth = renderHeight / Math.max(0.01, aspectRatio);
    }

    const offsetX = (pageWidthMm - renderWidth) / 2;
    const offsetY = marginY;

    if (i > 0) {
      pdf.addPage('a4', 'portrait');
    }

    pdf.addImage(imgData, 'PNG', offsetX, offsetY, renderWidth, renderHeight, undefined, 'FAST');
  }

  pdf.save(fileName);
}
