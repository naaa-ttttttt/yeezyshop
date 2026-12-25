import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Center, Resize, useGLTF } from "@react-three/drei";
import { Group, Mesh, MeshStandardMaterial } from "three";

// color, sideways place, height
const EXTRAS = [
  ["#c5d97a", -0.55, 1.4],
  ["#5b5f63", 0.55, 1.1],
  ["#b98a4a", -0.45, -1.5],
  ["#d8c9a8", 0.5, -1.3],
] as const;

// background slides that float and turn on their own
export default function Floaters() {
  const { scene } = useGLTF("/models/shoe.glb");
  const width = useThree((state) => state.viewport.width);
  const group = useRef<Group>(null);

  const copies = useMemo(
    () =>
      EXTRAS.map(([color]) => {
        const copy = scene.clone(true);
        const material = new MeshStandardMaterial({ color, roughness: 0.8 });
        copy.traverse((part) => {
          if (part instanceof Mesh) part.material = material;
        });
        return copy;
      }),
    [scene],
  );

  useFrame(({ clock }) => {
    group.current?.children.forEach((shoe, i) => {
      const time = clock.elapsedTime + i * 2;
      shoe.position.y = EXTRAS[i][2] + Math.sin(time * 0.7) * 0.25;
      shoe.rotation.set(Math.sin(time * 0.4) * 0.4, time * 0.3, 0.2);
    });
  });

  return (
    <group ref={group}>
      {copies.map((copy, i) => (
        <group key={EXTRAS[i][0]} position={[EXTRAS[i][1] * width, EXTRAS[i][2], -3]}>
          <Resize scale={1.1}>
            <Center>
              <primitive object={copy} />
            </Center>
          </Resize>
        </group>
      ))}
    </group>
  );
}
