// Basic form handling for demonstration
document.addEventListener("DOMContentLoaded", function () {
  // Contact form submission
  document
    .getElementById("contactForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Contact form submitted! (This would trigger GTM events)");
    });

  // Newsletter form submission
  document
    .getElementById("newsletterForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      alert(
        "Newsletter subscription successful! (This would trigger GTM events)"
      );
    });

  // File upload form
  document
    .getElementById("uploadForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      alert("File upload initiated! (This would trigger GTM events)");
    });

  // Search functionality
  document
    .querySelector('[data-btn-action="search"]')
    .addEventListener("click", function () {
      const searchTerm = document.getElementById("searchInput").value;
      if (searchTerm.trim()) {
        alert(
          "Search performed for: " +
            searchTerm +
            " (This would trigger GTM events)"
        );
      }
    });

  // Add click event listeners to all trackable buttons
  document.querySelectorAll(".trackable-btn").forEach((button) => {
    button.addEventListener("click", function () {
      const action = this.getAttribute("data-btn-action");
      const category = this.getAttribute("data-btn-category") || "button";
      const productId = this.getAttribute("data-product-id");
      const productName = this.getAttribute("data-product-name");
      const productPrice = this.getAttribute("data-product-price");

      console.log("Button clicked:", {
        action: action,
        category: category,
        productId: productId,
        productName: productName,
        productPrice: productPrice,
      });
    });
  });

  // Add click event listeners to all trackable links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const linkType = this.getAttribute("data-link-type");
      const linkText = this.textContent;

      console.log("Link clicked:", {
        linkType: linkType,
        linkText: linkText,
        href: this.getAttribute("href"),
      });
    });
  });
});
