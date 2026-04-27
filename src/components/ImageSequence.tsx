'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, useSpring } from 'framer-motion';

interface ImageSequenceProps {
  frameCount: number;
  baseUrl: string;
}

export default function ImageSequence({ frameCount, baseUrl }: ImageSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll();
  
  // Smoothen the scroll progress for buttery movement
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150, // Increased for better mobile response
    damping: 40,   // Adjusted for smoother deceleration
    restDelta: 0.0001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [1, frameCount]);

  useEffect(() => {
    const loadImages = async () => {
      let loadedCount = 0;
      const imagePromises = [];
      
      for (let i = 1; i <= frameCount; i++) {
        const frameNumber = i.toString().padStart(3, '0');
        const img = new Image();
        
        const promise = new Promise((resolve) => {
          img.onload = () => {
            loadedCount++;
            setProgress(Math.round((loadedCount / frameCount) * 100));
            resolve(img);
          };
          img.onerror = () => {
            console.error(`Failed to load frame ${frameNumber}`);
            loadedCount++; // Still count it to avoid blocking
            resolve(null);
          };
          img.src = `${baseUrl}/ezgif-frame-${frameNumber}.jpg`;
        });
        imagePromises.push(promise);
      }
      
      const loadedImages = await Promise.all(imagePromises);
      setImages(loadedImages.filter(img => img !== null) as HTMLImageElement[]);
      setIsLoaded(true);
    };

    loadImages();
  }, [frameCount, baseUrl]);

  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const render = (index: number) => {
      const imgIndex = Math.floor(index) - 1;
      const img = images[Math.min(imgIndex, images.length - 1)];
      if (!img) return;

      const logicalWidth = window.innerWidth;
      const logicalHeight = window.innerHeight;

      // Clear canvas (logical dimensions)
      context.clearRect(0, 0, logicalWidth, logicalHeight);

      // Draw image to fill logical dimensions
      // On mobile (portrait), we use a modified scale to prevent cutting off the headphones
      const isPortrait = logicalHeight > logicalWidth;
      let scale;
      
      if (isPortrait) {
        // On portrait, we want to see more of the width, so we don't zoom in as much on height
        // This is a mix between cover and contain
        scale = (logicalWidth / img.width) * 1.2; // Zoom slightly for a premium feel but not too much
      } else {
        // Desktop/Landscape uses standard cover
        scale = Math.max(logicalWidth / img.width, logicalHeight / img.height);
      }

      const x = (logicalWidth - img.width * scale) / 2;
      const y = (logicalHeight - img.height * scale) / 2;
      
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    const unsubscribe = frameIndex.on('change', (latest) => {
      render(latest);
    });

    // Initial render
    render(frameIndex.get());

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      
      // Reset the coordinate system to match screen pixels
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      
      // Use CSS to scale the canvas back down
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      
      render(frameIndex.get());
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, images, frameIndex]);

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
      {!isLoaded && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]">
          <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mb-4">
            <motion.div 
              className="h-full bg-accent-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 50 }}
            />
          </div>
          <div className="text-white/40 text-[10px] tracking-[0.4em] uppercase font-bold">
            Engineering Precision {progress}%
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="h-full w-full object-cover"
        style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}
      />
    </div>
  );
}
