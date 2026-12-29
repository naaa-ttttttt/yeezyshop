import { BackSide } from "three";

const SLOTS = 12;

function placeOnWall(slot: number, distance: number) {
  const angle = (slot / SLOTS) * Math.PI * 2;
  return {
    position: [Math.sin(angle) * distance, 0, -Math.cos(angle) * distance] as [number, number, number],
    rotation: [0, -angle, 0] as [number, number, number],
  };
}

function Doorway({ slot }: { slot: number }) {
  return (
    <group {...placeOnWall(slot, 9.85)}>
      <mesh position={[0, 1.4, 0]}>
        <planeGeometry args={[2.4, 2.8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 2.8, 0]}>
        <circleGeometry args={[1.2, 48, 0, Math.PI]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 1.4, 0.02]}>
        <planeGeometry args={[1.9, 2.8]} />
        <meshBasicMaterial color="#1b1712" />
      </mesh>
      <mesh position={[0, 2.8, 0.02]}>
        <circleGeometry args={[0.95, 48, 0, Math.PI]} />
        <meshBasicMaterial color="#1b1712" />
      </mesh>
    </group>
  );
}

function Column({ slot }: { slot: number }) {
  return (
    <group {...placeOnWall(slot + 0.5, 9.6)}>
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 5, 24]} />
        <meshStandardMaterial color="#f7f3ea" roughness={0.4} />
      </mesh>
      {[0.15, 4.85].map((height) => (
        <mesh key={height} position={[0, height, 0]}>
          <boxGeometry args={[0.65, 0.3, 0.65]} />
          <meshStandardMaterial color="#e8e0ce" />
        </mesh>
      ))}
    </group>
  );
}

export default function Architecture() {
  return (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[9.97, 9.97, 1, 96, 1, true]} />
        <meshBasicMaterial color="#ffffff" side={BackSide} />
      </mesh>
      {[1, 4.7].map((height) => (
        <mesh key={height} position={[0, height, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[9.92, 0.06, 8, 96]} />
          <meshStandardMaterial color="#b08d57" metalness={0.5} roughness={0.35} />
        </mesh>
      ))}
      {[0, 3, 6, 9].map((slot) => (
        <Doorway key={slot} slot={slot} />
      ))}
      {Array.from({ length: SLOTS }, (_, slot) => (
        <Column key={slot} slot={slot} />
      ))}
    </group>
  );
}
