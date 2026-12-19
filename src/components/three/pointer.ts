/**
 * Window-level pointer position in normalized device coords (-1..1).
 * Canvases ignore pointer events (so HTML on top stays clickable), so the
 * 3D scenes read the pointer from here for parallax.
 */
export const windowPointer = { x: 0, y: 0 };

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      windowPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      windowPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}
