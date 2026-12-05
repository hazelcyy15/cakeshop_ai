(function () {
  window.dataLayer = window.dataLayer || [];

  // 手機版導覽選單開關
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // WhatsApp 落單連結點擊追蹤 -> GTM dataLayer -> GA4 (whatsapp_click)
  const waLinks = document.querySelectorAll('a[href*="wa.me/"]');

  waLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const productName = link.getAttribute("data-product-name") || "一般查詢 / 落單";
      const productPrice = link.getAttribute("data-product-price") || "";
      const placement = link.getAttribute("data-wa-location") || document.title;

      window.dataLayer.push({
        event: "whatsapp_click",
        event_category: "engagement",
        event_label: productName,
        whatsapp_phone: "8526542xxxx",
        page_path: window.location.pathname,
        page_title: document.title,
        wa_placement: placement,
        item_name: productName,
        item_price: productPrice
      });
    });
  });
})();
