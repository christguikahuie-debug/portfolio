document.addEventListener("DOMContentLoaded", () => {
  const model = new PortfolioModel();
  const view = new PortfolioView(model);
  const controller = new PortfolioController(model, view);
  window.__portfolio = { model, view, controller }; // pratique pour debug en console
});
