import { useMemo } from "react";
import { MeshReflectorMaterial } from "@react-three/drei";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

const CHIP_COLORS = ["#f2ede3", "#9a958c", "#c2a878", "#55524d"];

function makeTerrazzo() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "#141414";
  pen.fillRect(0, 0, 512, 512);

  for (let chip = 0; chip < 1800; chip++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const size = 2 + Math.random() * 6;
    pen.fillStyle = CHIP_COLORS[chip % CHIP_COLORS.length];
    pen.beginPath();
    pen.moveTo(x, y);
    pen.lineTo(x + size, y + size * 0.4);
    pen.lineTo(x + size * 0.3, y + size);
    pen.fill();
  }

  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(5, 5);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export default function TerrazzoFloor() {
  const terrazzo = useMemo(() => makeTerrazzo(), []);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[10, 96]} />
      <MeshReflectorMaterial
        map={terrazzo}
        resolution={512}
        blur={[300, 100]}
        mixBlur={1}
        mixStrength={0.8}
        mirror={0.35}
        roughness={0.5}
      />
    </mesh>
  );
}
