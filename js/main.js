
$(function () {
  let $grid = $(".row.grid").isotope({
    itemSelector: ".element-item",
    layoutMode: "masonry",
    masonry: {
      columnWidth: ".element-item", // ensures equal column width
      gutter: 0, // optional: space between columns
    },
  });

  $(".button-group").on("click", "button", function () {
    let filterValue = $(this).attr("data-filter");

    // Always force refresh
    if (filterValue === "all") {
      $grid.isotope({ filter: "*" });
    } else {
      $grid.isotope({ filter: "." + filterValue });
    }

    // Reset active states
    $(".button-group button").removeClass("active");
    $(this).addClass("active");
  });

  $(".project-area .grid .test-popup-link").magnificPopup({
    type: "image",
    gallery: { enabled: true },
  });

  $(".site-main .about-area .owl-carousel").owlCarousel({
    loop: true,
    autoplay: true,
    dots: true,
    items: 1,
    responsive: {
      0: {
        items: 1,
      },
      544: {
        items: 2,
      },
    },
  });

  // Sticky Navigation menu
  let nav_offset_top = $(".header-area").height() + 50;

  function navbarfixed() {
    if ($(".header-area").length) {
      $(window).scroll(function () {
        let scroll = $(window).scrollTop();
        if (scroll >= nav_offset_top) {
          $(".header-area .main-menu").addClass("navbar_fixed");
        } else {
          $(".header-area .main-menu").removeClass("navbar_fixed");
        }
      });
    }
  }

  navbarfixed();
});
