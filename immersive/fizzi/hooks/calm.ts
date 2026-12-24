/* The visitor asked for less motion: nothing moves by itself, the scroll still drives the scenes. */
export const CALM = matchMedia("(prefers-reduced-motion:reduce)").matches;
