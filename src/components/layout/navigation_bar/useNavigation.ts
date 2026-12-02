import { useEffect } from "react";

// Lazy sections may still be at their fallback size when a jump starts; wait for layout to settle
// so the computed scroll target reflects real heights, not collapsed fallbacks.
const waitForStableLayout = () =>
  new Promise<void>((resolve) => {
    // Sections still loading need a moment to mount, so give height changes a moment to happen
    // rather than just one frame.
    const maxWaitMs = 800;
    const pollIntervalMs = 50;
    const stableChecksNeeded = 3;
    const start = Date.now();
    let lastHeight = -1;
    let stableChecks = 0;
    const poll = () => {
      const height = document.documentElement.scrollHeight;
      if (height === lastHeight) {
        stableChecks += 1;
      } else {
        stableChecks = 0;
        lastHeight = height;
      }
      if (stableChecks >= stableChecksNeeded || Date.now() - start >= maxWaitMs) {
        resolve();
        return;
      }
      setTimeout(poll, pollIntervalMs);
    };
    setTimeout(poll, pollIntervalMs);
  });

const waitForScrollEnd = () =>
  new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.removeEventListener("scrollend", finish);
      resolve();
    };
    window.addEventListener("scrollend", finish, { once: true });
    // Fallback for browsers without 'scrollend' (or a no-op scroll).
    setTimeout(finish, 1000);
  });

// Sidebar link highlighting and smooth scrolling.
export default function useNavigation() {
  useEffect(() => {
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".sidebar ul li a"));

    // Lazy sections swap their placeholder <section> node for a new one owned by the real
    // component once it mounts, so re-resolve live nodes by id every time instead of caching them.
    const getSections = () =>
      navLinks
        .map((link) => document.getElementById(link.hash.slice(1)))
        .filter((el): el is HTMLElement => Boolean(el));

    // Mounting sections ahead of the target (waitForStableLayout) shifts layout before the user's
    // intended scroll even starts: browsers apply scroll anchoring to compensate, which fires a
    // real 'scroll' event and would briefly flash the wrong link active. Suppress only for that
    // pre-scroll window; once the smooth scroll begins, 'scroll' events drive the highlight
    // section-by-section, same as a manual scroll.
    let suppressDuringPreScroll = false;

    const setActiveLink = (hash: string) =>
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === hash));

    const updateActiveOnScroll = () => {
      if (suppressDuringPreScroll) return;
      const sections = getSections();
      let currentSection = sections[0]?.id || "";
      const scrollPosition = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;
      // If at (or near) bottom, force last section active
      if (Math.abs(scrollPosition - pageHeight) < 2) {
        currentSection = sections[sections.length - 1]?.id || currentSection;
      } else {
        sections.forEach((section) => {
          if (window.scrollY >= section.offsetTop - section.clientHeight / 3) {
            currentSection = section.id;
          }
        });
      }
      setActiveLink(`#${currentSection}`);
    };

    // Re-queries the target after waiting: a node captured before the wait would be stale if a
    // lazy section replaced its placeholder in the meantime.
    const scrollToSection = async (targetSelector: string) => {
      suppressDuringPreScroll = true;
      try {
        await waitForStableLayout();
      } finally {
        suppressDuringPreScroll = false;
      }
      const targetSection = document.querySelector<HTMLElement>(targetSelector);
      if (!targetSection) return;
      const targetTop = targetSection.getBoundingClientRect().top + window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({
        top: Math.min(targetTop, maxScroll),
        behavior: "smooth",
      });
      await waitForScrollEnd();
      updateActiveOnScroll();
    };

    const handleClick = (event: MouseEvent) => {
      const { hash } = event.currentTarget as HTMLAnchorElement;
      if (document.querySelector(hash)) {
        event.preventDefault();
        void scrollToSection(hash);
      } else {
        setActiveLink(hash);
      }
    };

    window.addEventListener("scroll", updateActiveOnScroll);
    navLinks.forEach((link) => link.addEventListener("click", handleClick));

    setActiveLink(window.location.hash || "#home");
    updateActiveOnScroll();

    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      navLinks.forEach((link) => link.removeEventListener("click", handleClick));
    };
  }, []);
}
