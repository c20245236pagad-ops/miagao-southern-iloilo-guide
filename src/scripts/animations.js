import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initializeAnimations() {
	if (typeof window === "undefined" || typeof document === "undefined") return;

	const media = gsap.matchMedia();

	media.add("(prefers-reduced-motion: no-preference)", () => {
		const context = gsap.context(() => {
			const page = document.body.dataset.page;

			if (page === "home") {
				gsap.timeline({ defaults: { ease: "power3.out" } })
					.from(".home-hero .page-header", {
						autoAlpha: 0,
						y: 28,
						duration: 0.85,
					})
					.from(
						".hero__actions > *",
						{ autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.12 },
						"-=0.25",
					);
			} else {
				gsap.from(".page-header", {
					autoAlpha: 0,
					y: 22,
					duration: 0.8,
					ease: "power3.out",
				});
			}

			gsap.utils.toArray(".reveal").forEach((element) => {
				gsap.fromTo(
					element,
					{ autoAlpha: 0, y: 24 },
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.75,
						ease: "power2.out",
						scrollTrigger: {
							trigger: element,
							start: "top 88%",
							once: true,
						},
					},
				);
			});

			const progress = document.querySelector("[data-scroll-progress]");
			if (progress) {
				gsap.to(progress, {
					scaleX: 1,
					ease: "none",
					scrollTrigger: {
						trigger: document.documentElement,
						start: "top top",
						end: "max",
						scrub: 0.2,
					},
				});
			}
		}, document.body);

		requestAnimationFrame(() => ScrollTrigger.refresh());
		return () => context.revert();
	});

	return () => media.revert();
}
