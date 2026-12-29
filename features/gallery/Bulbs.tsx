const BULB_COUNT = 10;

export default function Bulbs() {
  return (
    <group>
      {Array.from({ length: BULB_COUNT }, (_, index) => {
        const angle = (index / BULB_COUNT) * Math.PI * 2;
        return (
          <group key={index} position={[Math.sin(angle) * 6, 0, -Math.cos(angle) * 6]}>
            <mesh position={[0, 4.5, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 1]} />
              <meshBasicMaterial color="#555555" />
            </mesh>
            <mesh position={[0, 3.9, 0]}>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshBasicMaterial color="#ffd99a" toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
