(function () {
  "use strict";

  var menuToggle = document.getElementById("mobile-menu-toggle");
  var navDrawer = document.getElementById("mobile-nav-drawer");

  if (menuToggle && navDrawer) {
    var menuIcon = menuToggle.querySelector(".material-symbols-outlined");

    function setDrawerState(open) {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu",
      );
      navDrawer.hidden = !open;
      if (menuIcon) {
        menuIcon.textContent = open ? "close" : "menu";
      }
    }

    menuToggle.addEventListener("click", function () {
      var isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!isExpanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !navDrawer.hidden) {
        setDrawerState(false);
        menuToggle.focus();
      }
    });
  }

  var galleryItems = Array.prototype.slice.call(
    document.querySelectorAll("[data-gallery-item]"),
  );
  var lightbox = document.getElementById("gallery-lightbox");

  if (galleryItems.length > 0 && lightbox) {
    var lightboxImg = document.getElementById("lightbox-img");
    var lightboxCaption = document.getElementById("lightbox-caption");
    var closeBtn = document.getElementById("lightbox-close");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");
    var currentIndex = 0;
    var lastFocusedElement = null;

    function showImage(index) {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      var item = galleryItems[currentIndex];
      var thumb = item.querySelector("img");
      lightboxImg.src = item.getAttribute("data-src") || "";
      lightboxImg.alt = thumb ? thumb.alt : "";
      lightboxCaption.textContent = item.getAttribute("data-caption") || "";
    }

    function openLightbox(index) {
      lastFocusedElement = document.activeElement;
      showImage(index);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (
        lastFocusedElement &&
        typeof lastFocusedElement.focus === "function"
      ) {
        lastFocusedElement.focus();
      }
    }

    galleryItems.forEach(function (item, index) {
      item.addEventListener("click", function () {
        openLightbox(index);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showImage(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showImage(currentIndex + 1);
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showImage(currentIndex - 1);
      if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
  }
  var zoomContainers = document.querySelectorAll(".media-frame, .card-media");
  zoomContainers.forEach(function (box) {
    box.addEventListener("click", function () {
      box.classList.toggle("is-zoomed");
    });
  });
})();
