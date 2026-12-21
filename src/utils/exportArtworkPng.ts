export const WALLPAPER_WIDTH = 1080;
export const WALLPAPER_HEIGHT = 1920;

export function formatArtworkTitleDate(date: Date = new Date()): {
  displayDate: string;
  fileDate: string;
  title: string;
  filename: string;
} {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear());
  const displayDate = `${day}/${month}/${year}`;
  const fileDate = `${day}-${month}-${year}`;
  return {
    displayDate,
    fileDate,
    title: `Bức Họa Cảm Xúc - ${displayDate}`,
    filename: `Buc-Hoa-Cam-Xuc-${fileDate}.png`,
  };
}

/**
 * Kết xuất tác phẩm SVG sang ảnh nền điện thoại PNG tỷ lệ 9:16 (1080×1920) on-demand.
 */
export async function exportSvgArtworkTo916Png(
  svgElement: SVGSVGElement,
  date: Date = new Date()
): Promise<{ dataUrl: string; filename: string; title: string; width: number; height: number } | null> {
  const meta = formatArtworkTitleDate(date);
  const canvas = document.createElement('canvas');
  canvas.width = WALLPAPER_WIDTH;
  canvas.height = WALLPAPER_HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return null;
  }

  // Navy night-sea backdrop gradient
  const grad = ctx.createLinearGradient(0, 0, WALLPAPER_WIDTH, WALLPAPER_HEIGHT);
  grad.addColorStop(0, '#111D67');
  grad.addColorStop(0.55, '#1E32B1');
  grad.addColorStop(1, '#111D67');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WALLPAPER_WIDTH, WALLPAPER_HEIGHT);

  // Subtle decorative stars
  ctx.fillStyle = 'rgba(247, 232, 181, 0.65)';
  const starPositions: Array<[number, number, number]> = [
    [140, 180, 3],
    [880, 240, 4],
    [260, 340, 2.5],
    [940, 1520, 3.5],
    [180, 1620, 3],
    [760, 1740, 2.5],
  ];
  for (const [sx, sy, sr] of starPositions) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Title header
  ctx.fillStyle = '#F7E8B5';
  ctx.textAlign = 'center';
  ctx.font = '600 44px Georgia, serif';
  ctx.fillText(meta.title, WALLPAPER_WIDTH / 2, 230);

  ctx.fillStyle = '#E8EEFA';
  ctx.font = '400 28px sans-serif';
  ctx.fillText('Họa nên bản sắc - Tô sắc tâm hồn', WALLPAPER_WIDTH / 2, 290);

  // White art card container
  const cardX = 90;
  const cardY = 420;
  const cardSize = 900;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardSize, cardSize, 36);
  ctx.fill();

  // Render SVG into image
  const serializer = new XMLSerializer();
  const svgMarkup = serializer.serializeToString(svgElement);
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const blobUrl = URL.createObjectURL(svgBlob);

  try {
    await new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, cardX + 36, cardY + 36, cardSize - 72, cardSize - 72);
        resolve();
      };
      img.onerror = () => reject(new Error('SVG render failed'));
      img.src = blobUrl;
    });
  } catch {
    // Keep clean framed wallpaper if SVG image decode is unsupported in headless env
  } finally {
    URL.revokeObjectURL(blobUrl);
  }

  // Footer note
  ctx.fillStyle = 'rgba(232, 238, 250, 0.85)';
  ctx.font = '500 24px sans-serif';
  ctx.fillText('Hệ sinh thái Họa CBT · ULIS', WALLPAPER_WIDTH / 2, 1780);

  const dataUrl = canvas.toDataURL('image/png');
  return {
    dataUrl,
    filename: meta.filename,
    title: meta.title,
    width: WALLPAPER_WIDTH,
    height: WALLPAPER_HEIGHT,
  };
}
