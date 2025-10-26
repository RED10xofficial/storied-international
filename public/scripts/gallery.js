document.addEventListener("DOMContentLoaded", function () {
  const galleryGrid = document.getElementById("gallery-grid");
  const viewMoreBtn = document.getElementById("view-more-btn");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  const images = [
    "storied-international-1.webp",
    "storied-international-10.webp",
    "storied-international-100.webp",
    "storied-international-101.webp",
    "storied-international-102.webp",
    "storied-international-103.webp",
    "storied-international-104.webp",
    "storied-international-105.webp",
    "storied-international-106.webp",
    "storied-international-107.webp",
    "storied-international-108.webp",
    "storied-international-109.webp",
    "storied-international-110.webp",
    "storied-international-111.webp",
    "storied-international-112.webp",
    "storied-international-113.webp",
    "storied-international-114.webp",
    "storied-international-115.webp",
    "storied-international-116.webp",
    "storied-international-117.webp",
    "storied-international-118.webp",
    "storied-international-119.webp",
    "storied-international-120.webp",
    "storied-international-121.webp",
    "storied-international-122.webp",
    "storied-international-123.webp",
    "storied-international-124.webp",
    "storied-international-125.webp",
    "storied-international-126.webp",
    "storied-international-127.webp",
    "storied-international-128.webp",
    "storied-international-129.webp",
    "storied-international-130.webp",
    "storied-international-131.webp",
    "storied-international-132.webp",
    "storied-international-133.webp",
    "storied-international-134.webp",
    "storied-international-135.webp",
    "storied-international-136.webp",
    "storied-international-137.webp",
    "storied-international-138.webp",
    "storied-international-139.webp",
    "storied-international-140.webp",
    "storied-international-141.webp",
    "storied-international-142.webp",
    "storied-international-143.webp",
    "storied-international-144.webp",
    "storied-international-145.webp",
    "storied-international-146.webp",
    "storied-international-147.webp",
    "storied-international-148.webp",
    "storied-international-149.webp",
    "storied-international-150.webp",
    "storied-international-151.webp",
    "storied-international-152.webp",
  ];

  const initiallyDisplayed = 10;
  let isExpanded = false;

  // Function to get thumbnail path
  function getThumbnailPath(image) {
    const parts = image.split(".");
    const name = parts[0];
    const extension = parts[1];
    return `assets/images/gallery/thumbnails/${name}_thumb.${extension}`;
  }

  // Intersection Observer for lazy loading
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          observer.unobserve(img);
        }
      });
    },
    { rootMargin: "0px 0px 200px 0px" } // Load images 200px before they enter the viewport
  );

  // Function to create and observe a gallery item
  function createAndObserveGalleryItem(imageSrc) {
    const galleryItem = document.createElement("div");
    galleryItem.className =
      "gallery-item rounded-lg overflow-hidden relative group aspect-square cursor-pointer";

    const img = document.createElement("img");
    const thumbSrc = getThumbnailPath(imageSrc);
    img.dataset.src = thumbSrc;
    img.dataset.original = `assets/images/gallery/${imageSrc}`;
    img.alt = "Wedding decor";
    img.className =
      "lazy w-full h-full object-cover group-hover:scale-105 transition-transform duration-300";

    galleryItem.appendChild(img);
    galleryGrid.appendChild(galleryItem);
    observer.observe(img);

    galleryItem.addEventListener("click", () => {
      lightboxImg.src = img.dataset.original;
      lightbox.classList.remove("hidden");
    });
  }

  // Handle "View More" button click
  if (viewMoreBtn) {
    viewMoreBtn.addEventListener("click", function () {
      if (!isExpanded) {
        // Add the rest of the images
        for (let i = initiallyDisplayed; i < images.length; i++) {
          createAndObserveGalleryItem(images[i]);
        }
        viewMoreBtn.textContent = "Show Less";
        isExpanded = true;
      } else {
        // Remove the extra images
        const galleryItems = galleryGrid.querySelectorAll(".gallery-item");
        for (let i = galleryItems.length - 1; i >= initiallyDisplayed; i--) {
          galleryGrid.removeChild(galleryItems[i]);
        }
        viewMoreBtn.textContent = "View More";
        isExpanded = false;
      }
    });
  }

  // Initially observe the images that are already in the HTML
  const initialItems = galleryGrid.querySelectorAll(".gallery-item");
  initialItems.forEach((item) => {
    const img = item.querySelector("img");
    if (img.classList.contains("lazy")) {
      observer.observe(img);
    }
    item.addEventListener("click", () => {
      lightboxImg.src = img.dataset.original;
      lightbox.classList.remove("hidden");
    });
  });

  // Lightbox close functionality
  if (lightboxClose) {
    lightboxClose.addEventListener("click", () => {
      lightbox.classList.add("hidden");
      lightboxImg.src = ""; // Clear src to stop loading
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.add("hidden");
        lightboxImg.src = ""; // Clear src to stop loading
      }
    });
  }
});
