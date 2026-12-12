/** Fixed 4× rasters for the 106×68 fragment plates. Power-of-two downsampling
 * levels prevent Chromium's warm/cold image cache from changing tiny pixels.
 * Large selected-card and webpage illustrations keep their original sources.
 */
const prepared = new Map<string, Promise<string>>();

export async function prepareLedPlates(root: ParentNode): Promise<void> {
  const images = [...root.querySelectorAll<HTMLImageElement>('.led90-stage .stage-world .frag.is-img img')];
  await Promise.all(images.map(async (img) => {
    const src = img.src;
    if (!prepared.has(src)) {
      prepared.set(src, (async () => {
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width = 424;
        canvas.height = 272;
        const ctx = canvas.getContext('2d')!;
        ctx.imageSmoothingQuality = 'high';
        // Match object-fit: cover without stretching the original illustration.
        const ratio = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
        const sw = canvas.width / ratio;
        const sh = canvas.height / ratio;
        ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh,
          0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/png');
      })());
    }
    img.src = await prepared.get(src)!;
    await img.decode();
  }));
}
