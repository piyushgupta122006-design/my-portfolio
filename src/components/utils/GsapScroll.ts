import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function setCharTimeline(
  _character: any,
  _camera: any
) {
  // 3D Character has been retired to maximize performance and eliminate UI lag
}

export function setAllTimeline() {
  const careerEl = document.querySelector(".career-section");
  if (!careerEl) return;

  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 75%",
      end: "bottom 70%",
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  careerTimeline
    .fromTo(".career-timeline", { maxHeight: "10%", opacity: 0 }, { maxHeight: "100%", opacity: 1, duration: 0.5 }, 0)
    .fromTo(".career-info-box", { opacity: 0.4, y: 15 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.4 }, 0);
}
