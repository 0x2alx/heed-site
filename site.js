/* Landing page: scroll-in for the steps and link tiles, and autoplay for the silent demo.
   The small script in the page's <head> decides whether scroll-in runs: it adds the "js" class only for visitors who
   haven't asked for less motion, and removes it again after 3 s unless this file has finished setting up the reveal
   by then (window.siteJs, set last), so a blocked, failed, slow or erroring load still shows everything. Plain ES2015
   (no optional chaining), which every browser with IntersectionObserver parses.
   The demo plays on its own unless the visitor asked for less motion or less data (Save-Data, where the browser
   reports it); the poster and the video controls are there either way. */
const root = document.documentElement;
if (root.classList.contains("js")) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8%" });
  document.querySelectorAll(".steps li, .card").forEach(el => {
    el.style.setProperty("--i", Array.prototype.indexOf.call(el.parentNode.children, el) % 3);
    io.observe(el);
  });
}
window.siteJs = true;
const video = document.querySelector(".promo");
const calm = !matchMedia("(prefers-reduced-motion: no-preference)").matches;
const saveData = navigator.connection && navigator.connection.saveData;
if (video && !calm && !saveData) {
  const playing = video.play();
  if (playing) playing.catch(() => {});
}
