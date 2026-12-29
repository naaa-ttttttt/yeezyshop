"use client";

import { useFrame } from "@react-three/fiber";

const TURN_SPEED = 0.05;

// turns the camera a little on every frame
export default function CameraDrift() {
  useFrame(({ camera }, delta) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!calm) camera.rotation.y -= TURN_SPEED * delta;
  });

  return null;
}
