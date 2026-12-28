// VideoLib FolderCoverImage uses 64 stops sampled at equal *horizontal* intervals
// along cubic-bezier(.563, 0, 1, 1). Solve x(t) first, then evaluate y(t).
const coverRadiusAt = (() => {
  const radii = Array.from({ length: 64 }, (_, i) => {
    const x = i / 63;
    if (x === 0 || x === 1) return x * 8;
    let low = 0;
    let high = 1;
    for (let step = 0; step < 18; step++) {
      const t = (low + high) / 2;
      const u = 1 - t;
      if (3 * 0.563 * t * u * u + (3 - 2 * t) * t * t < x) low = t;
      else high = t;
    }
    const t = (low + high) / 2;
    return 8 * (3 - 2 * t) * t * t;
  });
  return (heightFraction) => {
    const stop = Math.max(0, Math.min(1, 2 * heightFraction - 1)) * 63;
    const i = Math.min(62, Math.floor(stop));
    return radii[i] + (radii[i + 1] - radii[i]) * (stop - i);
  };
})();

// Blur only the lower half of this opaque photo. Two one-dimensional passes
// keep the work proportional to the radius. Clamp samples at the image edges.
function softenCover(ctx, width, height, scale) {
  const image = ctx.getImageData(0, 0, width, height);
  const scratch = new Uint8ClampedArray(image.data.length);
  const kernels = Array.from({ length: height }, (_, row) => {
    const sigma = coverRadiusAt(0.5 + (row + 0.5) / (2 * height)) * scale;
    const radius = Math.ceil(3 * sigma);
    const weights = new Float32Array(2 * radius + 1);
    let sum = 0;
    for (let i = -radius; i <= radius; i++) {
      const weight = i === 0 ? 1 : Math.exp(-(i * i) / (2 * sigma * sigma));
      weights[i + radius] = weight;
      sum += weight;
    }
    for (let i = 0; i < weights.length; i++) weights[i] /= sum;
    return { weights, radius, sigma };
  });

  function pass(src, dest, vertical) {
    const stride = vertical ? width * 4 : 4;
    const limit = (vertical ? height : width) - 1;
    for (let y = 0; y < height; y++) {
      const { weights, radius, sigma } = kernels[y];
      for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * 4;
        const pos = vertical ? y : x;
        let r = 0,
          g = 0,
          b = 0;
        for (let k = -radius; k <= radius; k++) {
          const index = offset + Math.min(limit - pos, Math.max(-pos, k)) * stride;
          const weight = weights[k + radius];
          r += src[index] * weight;
          g += src[index + 1] * weight;
          b += src[index + 2] * weight;
        }
        dest[offset] = r;
        dest[offset + 1] = g;
        dest[offset + 2] = b;
        // Retain full-resolution detail where the half-size sampler would
        // otherwise create a visible seam before the blur is even a pixel wide.
        if (vertical) dest[offset + 3] = 255 * Math.min(1, sigma * 2);
      }
    }
  }
  pass(image.data, scratch, false);
  pass(scratch, image.data, true);
  ctx.putImageData(image, 0, 0);
}

function setupCoverBlur(cover) {
  const canvas = cover.querySelector('canvas');
  const photo = cover.querySelector('img');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  function render() {
    if (!photo.naturalWidth || !canvas.clientWidth || !canvas.clientHeight) return;
    const scale = window.devicePixelRatio / 2;
    const w = Math.round(canvas.clientWidth * scale);
    const h = Math.round(canvas.clientHeight * scale);
    if (!w || !h || (canvas.width === w && canvas.height === h)) return;
    canvas.width = w;
    canvas.height = h;
    // Same center crop as object-fit: cover, with the canvas starting at mid-height.
    const ratio = Math.max(w / photo.naturalWidth, (2 * h) / photo.naturalHeight);
    const dw = photo.naturalWidth * ratio;
    const dh = photo.naturalHeight * ratio;
    ctx.drawImage(photo, (w - dw) / 2, -dh / 2, dw, dh);
    softenCover(ctx, w, h, scale);
  }
  photo.addEventListener('load', render, { once: true });
  new ResizeObserver(render).observe(canvas);
}
