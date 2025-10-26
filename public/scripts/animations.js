function applyAnimation(elementSelector, animationOptions) {
  const elements = document.querySelectorAll(elementSelector);
  if (elements.length === 0) return;

  elements.forEach((element) => {
    const textWrapper = element;
    // Split by words instead of characters to allow proper line breaking
    const words = textWrapper.textContent.trim().split(/\s+/);

    textWrapper.innerHTML = words
      .map((word) => {
        // For each word, wrap individual characters in spans but keep the word structure
        const wrappedWord = word.replace(
          /\S/g,
          "<span class='letter'>$&</span>"
        );
        return `<span class='word'>${wrappedWord}</span>`;
      })
      .join(" ");

    const targets = textWrapper.querySelectorAll(".letter");
    const options = Object.assign(
      {
        targets: targets,
        translateY: [100, 0],
        translateZ: 0,
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 1400,
        delay: (el, i) => 300 + 30 * i,
      },
      animationOptions
    );

    anime.timeline({ loop: false }).add(options);
  });
}
