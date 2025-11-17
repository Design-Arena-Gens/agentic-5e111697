import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const canvasRef = useRef(null);
  const [isGenerated, setIsGenerated] = useState(false);

  const generateImage = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Background
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, width, height);

    // Center point
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.35;

    // Draw vinyl grooves on left half
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width / 2, height);
    ctx.clip();

    // Vinyl background
    const vinylGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    vinylGradient.addColorStop(0, '#2a2a2a');
    vinylGradient.addColorStop(1, '#0a0a0a');
    ctx.fillStyle = vinylGradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Vinyl grooves
    ctx.strokeStyle = 'rgba(50, 50, 50, 0.8)';
    ctx.lineWidth = 1;
    for (let i = radius * 0.3; i < radius; i += 3) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, i, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Vinyl label
    const labelRadius = radius * 0.25;
    const labelGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, labelRadius);
    labelGradient.addColorStop(0, '#8B0000');
    labelGradient.addColorStop(1, '#4B0000');
    ctx.fillStyle = labelGradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, labelRadius, 0, Math.PI * 2);
    ctx.fill();

    // Center hole
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(centerX, centerY, labelRadius * 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Draw Oreo on right half
    ctx.save();
    ctx.beginPath();
    ctx.rect(width / 2, 0, width / 2, height);
    ctx.clip();

    // Oreo cookie (dark chocolate)
    const oreoGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    oreoGradient.addColorStop(0, '#3a2a1a');
    oreoGradient.addColorStop(1, '#1a0a00');
    ctx.fillStyle = oreoGradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Oreo pattern (embossed design)
    ctx.strokeStyle = 'rgba(60, 40, 20, 0.9)';
    ctx.lineWidth = 2;

    // Outer ring pattern
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI * 2) / 12;
      const x1 = centerX + Math.cos(angle) * radius * 0.7;
      const y1 = centerY + Math.sin(angle) * radius * 0.7;
      const x2 = centerX + Math.cos(angle) * radius * 0.85;
      const y2 = centerY + Math.sin(angle) * radius * 0.85;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Oreo text in center
    ctx.fillStyle = 'rgba(60, 40, 20, 0.8)';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('OREO', centerX, centerY - 15);

    // Dots pattern
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8;
      const x = centerX + Math.cos(angle) * radius * 0.5;
      const y = centerY + Math.sin(angle) * radius * 0.5;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inner cream layer edge
    ctx.strokeStyle = '#f5f5dc';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();

    // Draw dividing line with glow effect
    const gradient = ctx.createLinearGradient(width / 2 - 20, 0, width / 2 + 20, 0);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(width / 2 - 20, 0, 40, height);

    // Highlight the split
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    // Add text labels
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillText('VINYL', width / 4, height - 30);
    ctx.fillText('OREO', (width / 4) * 3, height - 30);

    setIsGenerated(true);
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'vinyl-oreo.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  useEffect(() => {
    generateImage();
  }, []);

  return (
    <>
      <Head>
        <title>Vinyl-Oreo Generator</title>
        <meta name="description" content="Generate a half vinyl, half Oreo image" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="container">
        <h1>Vinyl-Oreo Generator</h1>
        <p className="subtitle">Half vinyl record, half Oreo cookie</p>

        <div className="canvas-container">
          <canvas
            ref={canvasRef}
            width={800}
            height={800}
            className="canvas"
          />
        </div>

        <div className="buttons">
          <button onClick={generateImage} className="btn btn-primary">
            Regenerate
          </button>
          <button
            onClick={downloadImage}
            className="btn btn-secondary"
            disabled={!isGenerated}
          >
            Download Image
          </button>
        </div>
      </main>
    </>
  );
}
