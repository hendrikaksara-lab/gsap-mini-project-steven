import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const title = useRef();
  const subtitle = useRef();
  const boxes = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(title.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    })
      .from(subtitle.current, {
        y: 30,
        opacity: 0,
        duration: 0.8
      }, "-=0.5")
      .from(boxes.current, {
        x: 100,
        opacity: 0,
        rotation: 45,
        stagger: 0.2,
        duration: 1
      }, "-=0.5");
  }, []);

  return (
    <section className="hero">
      <h1 ref={title}>Animasikan Ide Anda</h1>
      <p ref={subtitle}>Ciptakan pengalaman imersif dengan GSAP</p>

      <div className="boxes">
        {[1,2,3].map((_, i) => (
          <div
            key={i}
            className="box"
            ref={el => boxes.current[i] = el}
          />
        ))}
      </div>
    </section>
  );
}