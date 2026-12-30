import { useEffect, useRef } from "react";

// Paint the design token as pixels rather than a CSS color so dynamic
// dark-mode extensions do not recolor it along with the surrounding UI.
export default function ColorSwatch({ hex, label, dark = false, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    function paint() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      context.fillStyle = hex;
      context.fillRect(0, 0, width, height);

      if (label) {
        const titleSize = Math.max(11, Math.min(16, width * 0.108));
        const hexSize = Math.max(10, Math.min(13, width * 0.093));
        context.fillStyle = dark ? "#fff" : "#10131D";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = `700 ${titleSize}px system-ui, sans-serif`;
        context.fillText(label, width / 2, height / 2 - titleSize * 0.6, width - 12);
        context.font = `${hexSize}px ui-monospace, monospace`;
        context.fillText(hex, width / 2, height / 2 + hexSize * 0.8, width - 12);
      }
    }

    paint();
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [hex, label, dark]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
