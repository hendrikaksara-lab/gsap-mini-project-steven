import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const section = useRef();
  const title = useRef();
  const button = useRef();

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section.current,
        start: "top top",
        end: "+=100%",
        scrub: true,
        pin: true
      }
    });

    tl.to(title.current, {
      scale: 0.8,
      y: -50
    })
    .from(button.current, {
      opacity: 0,
      y: 30
    })
    .to(section.current, {
      backgroundColor: "#111"
    });

  }, []);

  return (
    <section className="cta" ref={section}>
      <h1 ref={title}>Siap Membangun?</h1>
      <button ref={button}>Mulai Sekarang</button>
    </section>
  );
}