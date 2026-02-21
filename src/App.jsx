import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const headingRef = useRef(null);
  const stat1 = useRef(null);
  const stat2 = useRef(null);
  const stat3 = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    // Intro animation
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );

    gsap.fromTo(
      [stat1.current, stat2.current, stat3.current],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.3,
        delay: 0.5,
        ease: "power3.out",
      }
    );

    // Scroll animation
    gsap.to(boxRef.current, {
  y: -400,
  scale: 1.2,
  ease: "none",
  scrollTrigger: {
    trigger: boxRef.current,
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  },
});
  }, []);

  return (
    <div className="bg-black text-white h-[200vh]">
      <section className="h-screen flex flex-col justify-center items-center relative overflow-hidden">

        <h1
          ref={headingRef}
          className="text-5xl md:text-7xl tracking-[0.5em] font-light text-center"
        >
          W E L C O M E I T Z F I Z Z
        </h1>

        <div className="flex gap-12 mt-10 text-center">
          <div ref={stat1}>
            <h2 className="text-3xl font-bold">95%</h2>
            <p className="text-gray-400">Client Satisfaction</p>
          </div>

          <div ref={stat2}>
            <h2 className="text-3xl font-bold">120+</h2>
            <p className="text-gray-400">Projects Delivered</p>
          </div>

          <div ref={stat3}>
            <h2 className="text-3xl font-bold">5+</h2>
            <p className="text-gray-400">Years Experience</p>
          </div>
        </div>

        {/* Moving element */}
        <div
  ref={boxRef}
  className="absolute bottom-[-100px] w-[400px] h-[400px] 
             bg-gradient-to-r from-blue-500 to-purple-600 
             rounded-full blur-3xl opacity-60"
></div>

      </section>
    </div>
  );
}

export default App;