// hooks/useSmoothScroll.js
import { useEffect } from "react";

const useSmoothScroll = (optionsToSet) => {
  useEffect(() => {
    const defaultOptions = {
      // Scrolling Core
      frameRate: 150, // [Hz]
      animationTime: 600, // [ms]
      stepSize: 80, // [px]
      // Pulse (less tweakable)
      pulseAlgorithm: true,
      pulseScale: 4,
      pulseNormalize: 1,
      // Acceleration
      accelerationDelta: 50, // 50
      accelerationMax: 3, // 3
      // Keyboard Settings
      keyboardSupport: true, // option
      arrowScroll: 50, // [px]
      // Other
      fixedBackground: true,
      excluded: "",
    };

    const options = { ...defaultOptions, ...optionsToSet };

    const init = () => {
      // Paste the original code inside init function here

      // You may need to replace `window` with `document.documentElement` or other suitable elements if necessary
      const scrollRoot =
        window.document.scrollingElement || window.document.documentElement;
      const isScrollBehaviorSmooth =
        getComputedStyle(scrollRoot)["scroll-behavior"] === "smooth";

      if (!isScrollBehaviorSmooth) {
        // Paste the original code inside `if (!isScrollBehaviorSmooth)` block here
      }
    };

    init();

    return () => {
      // Cleanup logic here if needed
    };
  }, [optionsToSet]);
};

export default useSmoothScroll;
