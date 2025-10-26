/**
 * Global AOS Configuration
 * Enables AOS animations only on desktop devices, disabled on mobile
 */

(function () {
  "use strict";

  /**
   * Detect if the current device is mobile
   * @returns {boolean} True if mobile device, false otherwise
   */
  function isMobileDevice() {
    // Check screen width (mobile breakpoint: 768px and below)
    const screenWidth =
      window.innerWidth || document.documentElement.clientWidth;
    if (screenWidth <= 768) {
      return true;
    }

    // Check user agent for mobile devices
    const userAgent = navigator.userAgent.toLowerCase();
    const mobileKeywords = [
      "android",
      "iphone",
      "ipad",
      "ipod",
      "blackberry",
      "windows phone",
      "mobile",
      "opera mini",
    ];

    return mobileKeywords.some((keyword) => userAgent.includes(keyword));
  }

  /**
   * Remove AOS attributes from all elements on mobile devices
   */
  function removeAOSAttributesOnMobile() {
    if (isMobileDevice()) {
      // Find all elements with AOS attributes
      const elementsWithAOS = document.querySelectorAll("[data-aos]");

      elementsWithAOS.forEach((element) => {
        // Store original AOS attributes in case they need to be restored
        const aosAttributes = {};

        // Get all AOS-related attributes
        Array.from(element.attributes).forEach((attr) => {
          if (attr.name.startsWith("data-aos")) {
            aosAttributes[attr.name] = attr.value;
            element.removeAttribute(attr.name);
          }
        });

        // Store original attributes on the element for potential future use
        element._originalAOS = aosAttributes;
      });

      console.log("AOS attributes removed for mobile device");
    }
  }

  /**
   * Initialize AOS with global configuration
   */
  function initAOSConfig() {
    // Remove AOS attributes on mobile before AOS tries to process them
    removeAOSAttributesOnMobile();

    // Only initialize AOS on desktop devices
    if (!isMobileDevice()) {
      // Check if AOS is loaded
      if (typeof AOS !== "undefined") {
        AOS.init({
          duration: 1000,
          once: true,
          // Additional desktop-specific configuration
          offset: 120,
          delay: 0,
          easing: "ease-in-out",
          mirror: false,
          anchorPlacement: "top-bottom",
        });
        console.log("AOS initialized for desktop device");
      } else {
        console.warn("AOS library not found");
      }
    } else {
      console.log("AOS disabled for mobile device");
    }
  }

  /**
   * Handle window resize to re-evaluate device type
   */
  function handleResize() {
    // Debounce resize events
    clearTimeout(window.aosResizeTimeout);
    window.aosResizeTimeout = setTimeout(() => {
      // Refresh AOS if transitioning between mobile/desktop
      const wasMobile = document.body.classList.contains("aos-disabled");
      const isMobile = isMobileDevice();

      if (wasMobile !== isMobile) {
        if (isMobile) {
          // Switching to mobile - disable AOS
          if (typeof AOS !== "undefined") {
            AOS.refresh();
          }
          removeAOSAttributesOnMobile();
          document.body.classList.add("aos-disabled");
        } else {
          // Switching to desktop - enable AOS
          document.body.classList.remove("aos-disabled");
          // Restore AOS attributes if they were stored
          const elementsWithStoredAOS = document.querySelectorAll(
            "[data-aos], *[_originalAOS]"
          );
          elementsWithStoredAOS.forEach((element) => {
            if (element._originalAOS) {
              Object.keys(element._originalAOS).forEach((attrName) => {
                element.setAttribute(attrName, element._originalAOS[attrName]);
              });
            }
          });

          if (typeof AOS !== "undefined") {
            AOS.refresh();
          }
        }
      }
    }, 250);
  }

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAOSConfig);
  } else {
    initAOSConfig();
  }

  // Handle window resize
  window.addEventListener("resize", handleResize);

  // Add initial class to body for CSS purposes
  if (isMobileDevice()) {
    document.body.classList.add("aos-disabled");
  }

  // Expose global function for manual initialization if needed
  window.initStoriedAOS = initAOSConfig;
})();
