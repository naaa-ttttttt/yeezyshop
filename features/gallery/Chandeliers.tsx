const CHANDELIER_COUNT = 6;

const TIERS = [
  { radius: 0.7, height: 4, bulbs: 8 },
  { radius: 0.4, height: 4.35, bulbs: 5 },
];

function Chandelier() {
  return (
    <group>
      <mesh position={[0, 4.6, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.8]} />
        <meshStandardMaterial color="#b08d57" />
      </mesh>

      {TIERS.map((tier) => (
        <group key={tier.height} position={[0, tier.height, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[tier.radius, 0.025, 8, 48]} />
            <meshStandardMaterial color="#c9a45c" metalness={0.4} roughness={0.3} />
          </mesh>

          {Array.from({ length: tier.bulbs }, (_, index) => {
            const angle = (index / tier.bulbs) * Math.PI * 2;
            const x = Math.sin(angle) * tier.radius;
            const z = Math.cos(angle) * tier.radius;
            return (
              <group key={index} position={[x, 0, z]}>
                <mesh position={[0, 0.12, 0]}>
                  <sphereGeometry args={[0.06, 12, 12]} />
                  <meshBasicMaterial color="#ffd27a" toneMapped={false} />
                </mesh>
                <mesh position={[0, -0.18, 0]} scale={[1, 2.2, 1]}>
                  <octahedronGeometry args={[0.05]} />
                  <meshBasicMaterial color="#dcecff" transparent opacity={0.85} />
                </mesh>
              </group>
            );
          })}
        </group>
      ))}

      <mesh position={[0, 3.55, 0]}>
        <octahedronGeometry args={[0.14]} />
        <meshBasicMaterial color="#dcecff" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

export default function Chandeliers() {
  return (
    <group>
      {Array.from({ length: CHANDELIER_COUNT }, (_, index) => {
        const angle = (index / CHANDELIER_COUNT) * Math.PI * 2;
        return (
          <group key={index} position={[Math.sin(angle) * 6.5, 0, -Math.cos(angle) * 6.5]}>
            <Chandelier />
          </group>
        );
      })}
    </group>
  );
}
