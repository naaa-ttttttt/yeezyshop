import ScrollMotion from "@/animation/ScrollMotion";
import HeroTitle from "@/features/home/HeroTitle";
import HomeStop from "@/features/home/HomeStop";
import { STOPS } from "@/features/home/stops";
import Brand from "@/features/home/Brand";
import Newsletter from "@/features/home/Newsletter";

export default function Home() {
  return (
    <main>
      <HeroTitle />

      {STOPS.map((stop, index) => (
        <ScrollMotion key={stop.word} word={stop.word}>
          <HomeStop stop={stop} index={index} />
        </ScrollMotion>
      ))}

      <ScrollMotion from="left" word="YEEZY SLIDES">
        <Brand />
      </ScrollMotion>
      <ScrollMotion leaves={false}>
        <Newsletter />
      </ScrollMotion>
    </main>
  );
}
