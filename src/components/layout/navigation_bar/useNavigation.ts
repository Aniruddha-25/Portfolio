import { useEffect } from "react";

// Sidebar link highlighting and smooth scrolling.
export default function useNavigation() {
  useEffect(() => {
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".sidebar ul li a"));
    const sections = navLinks
      .map((link) => document.getElementById(link.hash.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));

    const setActiveLink = (hash: string) =>
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === hash));

    const updateActiveOnScroll = () => {
      let currentSection = sections[0]?.id || "";
      const scrollPosition = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;
      // If at (or near) bottom, force last section active
      if (Math.abs(scrollPosition - pageHeight) < 2) {
        currentSection = sections[sections.length - 1]?.id || currentSection;
      } else {
        sections.forEach((section, index) => {
          const previous = sections[index - 1];
          // Close enough, and past the middle of the one before, so short sections aren't skipped.
          const near = window.scrollY >= section.offsetTop - section.clientHeight / 3;
          const pastPrevious = !previous || window.scrollY >= previous.offsetTop + previous.clientHeight / 2;
          if (near && pastPrevious) currentSection = section.id;
        });
      }
      setActiveLink(`#${currentSection}`);
    };

    // Render the skipped sections first (see base.css), so the jump is measured from real heights.
    const jumpTo = (target: Element, behavior: ScrollBehavior) => {
      document.documentElement.dataset.renderAll = "";
      target.scrollIntoView({ behavior });
    };

    const handleClick = (event: MouseEvent) => {
      const { hash } = event.currentTarget as HTMLAnchorElement;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      jumpTo(target, "smooth");
    };

    window.addEventListener("scroll", updateActiveOnScroll);
    navLinks.forEach((link) => link.addEventListener("click", handleClick));

    // A link that opens the page at a section: the browser can't place it before React has rendered.
    const linked = sections.find((section) => `#${section.id}` === window.location.hash);
    if (linked) jumpTo(linked, "instant");

    setActiveLink(window.location.hash || "#home");
    updateActiveOnScroll();

    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      navLinks.forEach((link) => link.removeEventListener("click", handleClick));
    };
  }, []);
}
