export interface HeroSlide {
  id: string;
  /** Place or replace images inside `public/images/slider/` */
  image: string;
  alt: string;
  title: string;
  /** Render full-bleed across 100% of the banner width. */
  fullWidth?: boolean;
  /** CSS object-position for fullWidth slides (default "center 45%"). */
  position?: string;
  /** True when the image already has wide decorative side margins that should crop in on small mobile screens. */
  mobileCover?: boolean;
}

/**
 * Homepage auto-rotating carousel slides (`public/images/slider/`).
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "lord-ranganatha-adisesha",
    image: "/images/slider/slide-2-ranganatha.jpg",
    alt: "Lord Sri Ranganatha reclining on Adisesha surrounded by utsava murtis and brass lamps",
    title: "Lord Sri Ranganatha on Adisesha",
    fullWidth: true,
    position: "center 40%",
  },
  {
    id: "temple-dwajasthambam",
    image: "/images/slider/slide-4-temple-wide.jpg",
    alt: "Wide panoramic view of the golden temple gopuram, dwajasthambam, garlands and traditional rangoli at sunset",
    title: "Temple Gopuram & Dwajasthambam",
    fullWidth: true,
  },
  {
    id: "utsava-murtis-prabhavali",
    image: "/images/slider/slide-3-utsava.jpg",
    alt: "Sri Ranganatha Temple utsava murtis under the golden Prabhavali arch with rose and jasmine garlands",
    title: "Utsava Murtis Darshan",
    fullWidth: true,
    position: "center 55%",
  },
  {
    id: "ranganatha-alankaram",
    image: "/images/slider/slide-1.jpg",
    alt: "Sri Ranganatha Temple utsava murti adorned with fresh flower garlands",
    title: "Sri Ranganatha Alankaram",
    fullWidth: true,
    mobileCover: true,
  },
];
