"use client";

import { useEffect, useState } from "react";

export default function Aquarium() {
  const [fish, setFish] = useState([]);

  // Spawn 5 fish with random positions
  useEffect(() => {
    const initialFish = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      direction: Math.random() < 0.5 ? 1 : -1, // left/right
      speed: 1 + Math.random() * 2, // random speed
    }));
    setFish(initialFish);
  }, []);

  // Move fish every 50ms
  useEffect(() => {
    const interval = setInterval(() => {
      setFish((fishes) =>
        fishes.map((f) => {
          let newX = f.x + f.direction * f.speed;

          // bounce off edges
          if (newX < 0 || newX > window.innerWidth - 50) {
            f.direction *= -1;
            newX = Math.max(0, Math.min(newX, window.innerWidth - 50));
          }

          return { ...f, x: newX };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-blue-400">
      {fish.map((f) => (
        <div
          key={f.id}
          className="absolute w-12 h-6 bg-orange-400 rounded-full"
          style={{
            left: f.x,
            top: f.y,
            transform: `scaleX(${f.direction})`,
          }}
        />
      ))}
    </div>
  );
}
