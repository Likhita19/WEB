/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from "react";
import { CelestialObject } from "../types";
import { Move, ZoomIn, ZoomOut, RotateCw } from "lucide-react";

interface CanvasUniverseProps {
  celestialObjects: CelestialObject[];
  selectedObject: CelestialObject | null;
  onSelectObject: (obj: CelestialObject) => void;
}

export default function CanvasUniverse({
  celestialObjects,
  selectedObject,
  onSelectObject
}: CanvasUniverseProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Interaction/Camera State
  const [zoom, setZoom] = useState<number>(1.2);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoveredObj, setHoveredObj] = useState<CelestialObject | null>(null);
  const [time, setTime] = useState<number>(0);

  // Animation ticks
  useEffect(() => {
    let frameId: number;
    const tick = () => {
      setTime((prev) => prev + 0.05);
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Window resize observer
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.parentElement?.getBoundingClientRect();
      canvas.width = rect?.width || window.innerWidth;
      canvas.height = rect?.height || 500;
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Paint loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const centerX = W / 2 + panX;
    const centerY = H / 2 + panY;

    // Clear Canvas with Dark Deep Space
    ctx.fillStyle = "#020208";
    ctx.fillRect(0, 0, W, H);

    // Draw Subtle Colorful Gas Nebula Particles Background
    const nebulaGlow = ctx.createRadialGradient(
      W / 2 + panX * 0.3, H / 2 + panY * 0.3, 10,
      W / 2 + panX * 0.3, H / 2 + panY * 0.3, W * 0.8
    );
    nebulaGlow.addColorStop(0, "rgba(20, 10, 45, 0.45)");
    nebulaGlow.addColorStop(0.5, "rgba(5, 5, 20, 0.25)");
    nebulaGlow.addColorStop(1, "rgba(0, 0, 0, 1)");
    ctx.fillStyle = nebulaGlow;
    ctx.fillRect(0, 0, W, H);

    // Draw Twinkling Stars
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 120; i++) {
      // Use deterministic math so stars don't fly around random positions
      const x = (Math.sin(i * 1234.5) * 0.5 + 0.5) * W;
      const y = (Math.cos(i * 5432.1) * 0.5 + 0.5) * H;
      const sizeStr = Math.sin(time * 0.1 + i) * 0.4 + 0.9;
      const alpha = Math.max(0.2, Math.sin(time * 0.5 + i) * 0.4 + 0.6);
      
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fillRect(x, y, sizeStr, sizeStr);
    }

    // Draw Sci-Fi Space Grid
    ctx.strokeStyle = "rgba(40, 80, 200, 0.05)";
    ctx.lineWidth = 1;
    const gridSpacing = 60 * zoom;
    const offsetX = panX % gridSpacing;
    const offsetY = panY % gridSpacing;
    
    for (let x = offsetX; x < W; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = offsetY; y < H; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Paint Orbits & Planets
    celestialObjects.forEach((obj) => {
      const isSun = obj.id === "sun";
      let posX = centerX;
      let posY = centerY;

      if (!isSun) {
        // Calculate dynamic coordinate based on orbital mechanics
        const angle = time * obj.orbitSpeed;
        const radius = obj.orbitRadius * 5.0 * zoom;
        posX = centerX + Math.cos(angle) * radius;
        posY = centerY + Math.sin(angle) * radius * 0.85; // slightly elliptic/inclined

        // Draw Orbit Path
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius, radius * 0.85, 0, 0, Math.PI * 2);
        ctx.strokeStyle = selectedObject?.id === obj.id 
          ? "rgba(100, 150, 255, 0.25)" 
          : "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = selectedObject?.id === obj.id ? 1.5 : 0.8;
        ctx.stroke();
      }

      // Hover / Click Target Radius Bounds
      const radSize = Math.max(obj.size * 0.6 * zoom, 5);

      // Draw Selected indicator reticle
      if (selectedObject?.id === obj.id) {
        ctx.strokeStyle = "#4da6ff";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(posX, posY, radSize + 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(77, 166, 255, 0.3)";
        ctx.lineWidth = 0.5;
        // Sci fi dashes
        ctx.beginPath();
        ctx.moveTo(posX - radSize - 20, posY);
        ctx.lineTo(posX + radSize + 20, posY);
        ctx.moveTo(posX, posY - radSize - 20);
        ctx.lineTo(posX, posY + radSize + 20);
        ctx.stroke();
      }

      // Draw Planet Sphere with 3D Radial Grating lighting shading
      const bubbleGlow = ctx.createRadialGradient(
        posX - radSize * 0.3, posY - radSize * 0.3, radSize * 0.1,
        posX, posY, radSize
      );

      bubbleGlow.addColorStop(0, "#ffffff");
      bubbleGlow.addColorStop(0.35, obj.color);
      bubbleGlow.addColorStop(1, darkenHex(obj.color, 0.8));

      ctx.beginPath();
      ctx.arc(posX, posY, radSize, 0, Math.PI * 2);
      ctx.fillStyle = bubbleGlow;
      ctx.shadowBlur = isSun ? 35 : 5;
      ctx.shadowColor = obj.color;
      ctx.fill();
      ctx.shadowBlur = 0; // reset shadow files

      // Draw Rings if object has rings (e.g. Saturn)
      if (obj.hasRings) {
        ctx.strokeStyle = obj.ringsColor || "rgba(200, 200, 200, 0.3)";
        ctx.lineWidth = 6 * zoom;
        ctx.beginPath();
        ctx.ellipse(posX, posY, radSize * 2.3, radSize * 0.7, Math.PI / 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw Moons (e.g. Earth, Jupiter, Saturn moons)
      if (obj.id === "earth") {
        const moonAngle = time * 0.12;
        const moonDist = radSize * 2.2;
        const moonX = posX + Math.cos(moonAngle) * moonDist;
        const moonY = posY + Math.sin(moonAngle) * moonDist * 0.8;
        ctx.beginPath();
        ctx.arc(moonX, moonY, radSize * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = "#888899";
        ctx.fill();
      }

      // Draw active highlight circle on hovered planet
      if (hoveredObj?.id === obj.id) {
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(posX, posY, radSize + 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw HUD planet label
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillStyle = selectedObject?.id === obj.id ? "#ffffff" : "rgba(255,255,255,0.65)";
      ctx.textAlign = "center";
      
      const labelY = posY + radSize + 16;
      ctx.fillText(obj.name.toUpperCase(), posX, labelY);
    });

    // Outer Overlay UI Information inside Canvas
    ctx.font = "10px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(77, 166, 255, 0.6)";
    ctx.textAlign = "left";
    ctx.fillText(`COSMIC RADAR: ONLINE | OBJECTS: ${celestialObjects.length}`, 20, 25);
    ctx.fillText(`CAM SCALE: ${zoom.toFixed(2)}x | TIME COORD: ${time.toFixed(1)}s`, 20, 40);

  }, [celestialObjects, selectedObject, zoom, panX, panY, hoveredObj, time]);

  // Darken hex colors for 3D shade simulation
  function darkenHex(hex: string, percent: number): string {
    const num = parseInt(hex.replace("#", ""), 16),
      amt = Math.round(2.55 * percent),
      R = (num >> 16) - amt,
      G = ((num >> 8) & 0x00FF) - amt,
      B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R < 0 ? 0 : R > 255 ? 255 : R) * 0x10000 + (G < 0 ? 0 : G > 255 ? 255 : G) * 0x100 + (B < 0 ? 0 : B > 255 ? 255 : B)).toString(16).slice(1);
  }

  // Mouse Handlers for Pan & Select
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isDragging) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setPanX((prev) => prev + dx);
      setPanY((prev) => prev + dy);
      setDragStart({ x: e.clientX, y: e.clientY });
    } else {
      // Hit detection for hovering objects
      const rect = canvas.getBoundingClientRect();
      const mX = e.clientX - rect.left;
      const mY = e.clientY - rect.top;

      const W = canvas.width;
      const H = canvas.height;
      const centerX = W / 2 + panX;
      const centerY = H / 2 + panY;

      let found: CelestialObject | null = null;

      celestialObjects.forEach((obj) => {
        const isSun = obj.id === "sun";
        let posX = centerX;
        let posY = centerY;

        if (!isSun) {
          const angle = time * obj.orbitSpeed;
          const radius = obj.orbitRadius * 5.0 * zoom;
          posX = centerX + Math.cos(angle) * radius;
          posY = centerY + Math.sin(angle) * radius * 0.85;
        }

        const radSize = Math.max(obj.size * 0.6 * zoom, 5);
        const dist = Math.hypot(mX - posX, mY - posY);
        if (dist <= radSize + 15) {
          found = obj;
        }
      });

      setHoveredObj(found);
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(false);
    
    // If it was a quick click without much drag, trigger selection
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const mX = e.clientX - rect.left;
    const mY = e.clientY - rect.top;

    const W = canvas.width;
    const H = canvas.height;
    const centerX = W / 2 + panX;
    const centerY = H / 2 + panY;

    celestialObjects.forEach((obj) => {
      const isSun = obj.id === "sun";
      let posX = centerX;
      let posY = centerY;

      if (!isSun) {
        const angle = time * obj.orbitSpeed;
        const radius = obj.orbitRadius * 5.0 * zoom;
        posX = centerX + Math.cos(angle) * radius;
        posY = centerY + Math.sin(angle) * radius * 0.85;
      }

      const radSize = Math.max(obj.size * 0.6 * zoom, 5);
      const dist = Math.hypot(mX - posX, mY - posY);
      if (dist <= radSize + 15) {
        onSelectObject(obj);
      }
    });
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const ds = e.deltaY < 0 ? 0.1 : -0.1;
    setZoom((prev) => Math.max(0.4, Math.min(3.0, prev + ds)));
  };

  const handleResetCamera = () => {
    setZoom(1.2);
    setPanX(0);
    setPanY(0);
  };

  return (
    <div id="universe-canvas-wrapper" className="relative w-full h-[400px] md:h-[460px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-xs shadow-inner select-none">
      <canvas
        id="universe-canvas"
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        className="w-full h-full block cursor-grab active:cursor-grabbing"
      />
      
      {/* Floating HUD controls */}
      <div id="radar-hud-controls" className="absolute bottom-4 right-4 flex items-center gap-2 bg-slate-900/80 backdrop-blur border border-slate-800 p-2 rounded-lg text-slate-400">
        <button
          onClick={() => setZoom((z) => Math.min(3, z + 0.1))}
          className="p-1 hover:text-white hover:bg-slate-800 rounded transition"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))}
          className="p-1 hover:text-white hover:bg-slate-800 rounded transition"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleResetCamera}
          className="p-1 hover:text-white hover:bg-slate-800 rounded transition flex items-center gap-1 text-[10px]"
          title="Recenter Camera"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>RESET</span>
        </button>
      </div>

      <div id="radar-tip" className="absolute top-4 right-4 flex items-center gap-2 bg-slate-900/60 backdrop-blur border border-slate-800/60 px-2.5 py-1 rounded-full text-[10px] text-slate-500">
        <Move className="w-3 h-3 animate-pulse" />
        <span>Drag to pan system | Scroll to zoom | Click outer bodies</span>
      </div>
    </div>
  );
}
