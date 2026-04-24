import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const cards = useRef([]);

  useEffect(() => {
    cards.current.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1
      });
    });
  }, []);

  return (
    <section className="features">
      {["Kecepatan", "Kontrol", "Kreativitas"].map((text, i) => (
        <div
          className="card"
          key={i}
          ref={el => cards.current[i] = el}
        >
          <h2>{text}</h2>
          <p>Deskripsi fitur {text}</p>
        </div>
      ))}
    </section>
  );
}