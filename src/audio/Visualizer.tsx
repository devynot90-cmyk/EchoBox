import React, { useEffect, useRef } from 'react';

export interface VisualizerProps {
  analyser?: AnalyserNode;
  type?: 'bars' | 'circular' | 'wave';
}

const Visualizer: React.FC<VisualizerProps> = ({ analyser, type = 'bars' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (type === 'bars') {
        const barWidth = canvas.width / dataArray.length;
        dataArray.forEach((value, index) => {
          const barHeight = (value / 255) * canvas.height;
          ctx.fillStyle = `hsl(217, 100%, ${50 + (value / 255) * 50}%)`;
          ctx.fillRect(index * barWidth, canvas.height - barHeight, barWidth - 1, barHeight);
        });
      } else if (type === 'wave') {
        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const sliceWidth = canvas.width / dataArray.length;
        let x = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * canvas.height) / 2;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }
        ctx.stroke();
      }
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [analyser, type]);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
};

export default Visualizer;
