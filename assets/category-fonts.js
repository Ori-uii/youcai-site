if (document.fonts) {
  const root = document.documentElement;
  root.classList.add("category-fonts-loading");

  const deadline = new Promise(resolve => setTimeout(resolve, 180, false));
  const weights = document.currentScript.hasAttribute("data-footer") ? [600, 700] : [600];
  const fontsLoaded = Promise.all(
    weights.map(weight => document.fonts.load(`${weight} 1em "Noto Sans SC"`, "跨境金融"))
  ).then(faces => faces.every(weight => weight.length > 0), () => false);

  // Once the labels are visible, keep their chosen font for this page load.
  Promise.race([fontsLoaded, deadline]).then(ready => {
    root.classList.toggle("category-fonts-ready", ready);
    root.classList.remove("category-fonts-loading");
  });
}
