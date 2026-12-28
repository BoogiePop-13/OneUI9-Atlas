// Converts the SVG subset in the bundled icon collection. No external resources are loaded.
(() => {
  const attr = (node, name, fallback = '') => node.getAttribute(name) ?? fallback;
  const number = (node, name, fallback = 0) => Number(attr(node, name, fallback));
  const decimal = (value) => Number(value.toFixed(8));
  const hex = (value) => Math.round(value).toString(16).padStart(2, '0');

  function color(value, opacity = 1) {
    let rgb = value.trim().toLowerCase();
    if (rgb === 'currentcolor' || rgb === 'black') rgb = '#000000';
    if (rgb === 'white') rgb = '#ffffff';
    if (/^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/.test(rgb)) {
      rgb = '#' + rgb.match(/\d+/g).map(hex).join('');
    }
    if (/^#[\da-f]{3,4}$/.test(rgb)) rgb = '#' + [...rgb.slice(1)].map((c) => c + c).join('');
    if (!/^#[\da-f]{6}([\da-f]{2})?$/.test(rgb)) throw new Error('图标使用了未支持的颜色');
    // SVG places alpha last, Android places it first.
    const alpha = opacity * parseInt(rgb.slice(7) || 'ff', 16);
    return ('#' + (alpha === 255 ? '' : hex(alpha)) + rgb.slice(1, 7)).toUpperCase();
  }

  function shape(node) {
    if (node.localName === 'path') return attr(node, 'd').trim();
    const width = number(node, 'width'),
      height = number(node, 'height');
    let x = number(node, 'x'),
      y = number(node, 'y');
    // The outer mask in quick_share is a rectangle rotated around its corner.
    const rotation = attr(node, 'transform').match(/^rotate\(-?180[,\s]+([\d.-]+)[,\s]+([\d.-]+)\)$/);
    if (rotation) {
      x = 2 * rotation[1] - x - width;
      y = 2 * rotation[2] - y - height;
    }
    const rx = Math.min(width / 2, number(node, 'rx', number(node, 'ry')));
    const ry = Math.min(height / 2, number(node, 'ry', number(node, 'rx')));
    const right = x + width,
      bottom = y + height;
    if (!rx || !ry) return `M${x} ${y}H${right}V${bottom}H${x}Z`;
    const arc = `A${rx} ${ry} 0 0 1 `;
    return (
      `M${x + rx} ${y}H${right - rx}${arc}${right} ${y + ry}` +
      `V${bottom - ry}${arc}${right - rx} ${bottom}` +
      `H${x + rx}${arc}${x} ${bottom - ry}` +
      `V${y + ry}${arc}${x + rx} ${y}Z`
    );
  }

  window.atlasVectorNote = (sourceSvg) => {
    if (sourceSvg.includes('<mask')) return '单色蒙版已转为裁剪路径，边缘的抗锯齿效果可能略有差异。';
    if (sourceSvg.includes('<radialGradient'))
      return '保留径向渐变和色标透明度，建议使用 Android 7.0（API 24）及以上版本。';
    return '';
  };

  window.atlasVector = (sourceSvg, sizeDp = 24) => {
    const doc = new DOMParser().parseFromString(sourceSvg, 'image/svg+xml');
    const svg = doc.documentElement;
    const [x, y, width, height] = attr(svg, 'viewBox')
      .trim()
      .split(/[,\s]+/)
      .map(Number);
    const scale = sizeDp / Math.max(width, height);
    if (svg.localName !== 'svg' || !(width > 0 && height > 0 && scale > 0 && Number.isFinite(scale))) {
      throw new Error('无法读取图标尺寸');
    }
    const lines = ['<?xml version="1.0" encoding="utf-8"?>'];
    let indent = '';

    function tag(name, attributes, children) {
      const attrs = Object.entries(attributes).map(([key, value]) => {
        const escaped = String(value)
          .replaceAll('&', '&amp;')
          .replaceAll('"', '&quot;')
          .replaceAll('<', '&lt;');
        return (key === 'name' || key.startsWith('xmlns:') ? '' : 'android:') + key + '="' + escaped + '"';
      });
      const separator = attrs.length > 2 ? '\n' + indent + '    ' : ' ';
      const start = '<' + name + (attrs.length ? separator + attrs.join(separator) : '');
      lines.push(indent + start + (children ? '>' : ' />'));
      if (!children) return;
      indent += '    ';
      children();
      indent = indent.slice(4);
      lines.push(indent + '</' + name + '>');
    }

    function reference(value) {
      const id = value.match(/^url\(#([^)]+)\)$/)?.[1];
      if (!id) return null;
      const target = doc.getElementById(id);
      if (!target) throw new Error('缺少图标引用的图形');
      return target;
    }

    function radialGradient(gradient, fillAlpha) {
      tag('aapt:attr', { name: 'android:fillColor' }, () => {
        tag(
          'gradient',
          {
            type: 'radial',
            centerX: number(gradient, 'cx'),
            centerY: number(gradient, 'cy'),
            gradientRadius: number(gradient, 'r'),
          },
          () => {
            for (const stop of gradient.children) {
              tag('item', {
                offset: number(stop, 'offset'),
                // The Android SDK preview ignores path fillAlpha on gradients. Bake it into each stop.
                color: color(attr(stop, 'stop-color'), fillAlpha * number(stop, 'stop-opacity', 1)),
              });
            }
          },
        );
      });
    }

    function path(node, fill) {
      const attrs = {};
      const gradient = reference(fill);
      const opacity = number(node, 'opacity', 1);
      const fillAlpha = decimal(opacity * number(node, 'fill-opacity', 1));
      if (fill !== 'none' && fillAlpha) {
        if (!gradient) attrs.fillColor = color(fill);
        if (!gradient && fillAlpha < 1) attrs.fillAlpha = fillAlpha;
        if (attr(node, 'fill-rule') === 'evenodd') attrs.fillType = 'evenOdd';
      }
      const stroke = attr(node, 'stroke', 'none');
      const strokeAlpha = decimal(opacity * number(node, 'stroke-opacity', 1));
      if (stroke !== 'none' && strokeAlpha) {
        attrs.strokeColor = color(stroke);
        attrs.strokeWidth = number(node, 'stroke-width', 1);
        if (strokeAlpha < 1) attrs.strokeAlpha = strokeAlpha;
        if (node.hasAttribute('stroke-linecap')) attrs.strokeLineCap = attr(node, 'stroke-linecap');
        if (node.hasAttribute('stroke-linejoin')) attrs.strokeLineJoin = attr(node, 'stroke-linejoin');
      }
      if (!attrs.fillColor && !attrs.strokeColor && !gradient) return;
      attrs.pathData = shape(node);
      tag('path', attrs, gradient ? () => radialGradient(gradient, fillAlpha) : null);
    }

    function draw(container, inheritedFill) {
      for (const node of container.children) {
        const fill = attr(node, 'fill', inheritedFill);
        if (node.localName === 'path' || node.localName === 'rect') {
          path(node, fill);
        } else if (node.localName === 'g') {
          const translation = attr(node, 'transform').match(/^translate\(([^)]+)\)$/);
          const [dx, dy = 0] = translation ? translation[1].split(/[,\s]+/).map(Number) : [];
          tag('group', translation ? { translateX: dx, translateY: dy } : {}, () => {
            // All six masks contain one opaque shape inside their bounds.
            // A second, redundant rectangular clip would hide the shape in Android Studio's preview.
            const clip = reference(attr(node, 'mask')) || reference(attr(node, 'clip-path'));
            if (clip) tag('clip-path', { pathData: shape(clip.firstElementChild) });
            draw(node, fill);
          });
        }
      }
    }

    const root = { 'xmlns:android': 'http://schemas.android.com/apk/res/android' };
    if (svg.querySelector('radialGradient')) root['xmlns:aapt'] = 'http://schemas.android.com/aapt';
    root.width = decimal(width * scale) + 'dp';
    root.height = decimal(height * scale) + 'dp';
    root.viewportWidth = width;
    root.viewportHeight = height;
    tag('vector', root, () => {
      const content = () => draw(svg, attr(svg, 'fill', 'black'));
      if (x || y) tag('group', { translateX: -x, translateY: -y }, content);
      else content();
    });
    return lines.join('\n') + '\n';
  };
})();
