(() => {
  const measurementId = "G-D857R6M8HR";
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(tag);

  document.addEventListener("click", (event) => {
    const bookingLink = event.target.closest?.("a[data-booking-property]");
    if (bookingLink) {
      gtag("event", "booking_cta_click", {
        property_slug: bookingLink.dataset.bookingProperty,
      });
    }
  });
})();
