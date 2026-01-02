document.addEventListener("DOMContentLoaded", () => {
  const brands = document.querySelectorAll(".brand");

  brands.forEach((brand) => {
    brand.addEventListener("click", () => {
      document
        .querySelector(".brand.brandactive")
        ?.classList.remove("brandactive");
      brand.classList.add("brandactive");

      const selected = brand.dataset.brand;

      document.querySelectorAll(".cell").forEach((cell) => {
        cell.classList.remove("gtghighlight");
      });

      document.querySelectorAll("." + selected).forEach((cell) => {
        cell.classList.add("gtghighlight");
      });
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const accordionTitles = document.querySelectorAll(".accordion-btn");

  accordionTitles.forEach((accordionTitle) => {
    accordionTitle.addEventListener("click", () => {
      if (accordionTitle.classList.contains("is-open")) {
        accordionTitle.classList.remove("is-open");
      } else {
        const accordionTitlesWithIsOpen = document.querySelectorAll(".is-open");
        accordionTitlesWithIsOpen.forEach((accordionTitleWithIsOpen) => {
          accordionTitleWithIsOpen.classList.remove("is-open");
        });
        accordionTitle.classList.add("is-open");
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const singleBox = document.querySelector(".subscription-box");
  const doubleBox = document.querySelector(".subscription-box-double");

  const singleRadio = singleBox.querySelector("input[type='radio']");
  const doubleRadio = doubleBox.querySelector("input[type='radio']");

  // DEFAULT STATE
  singleBox.classList.add("active");
  doubleBox.classList.add("not-active");
  singleRadio.checked = true;

  // CLICK HANDLERS
  singleRadio.addEventListener("change", () => {
    if (singleRadio.checked) {
      singleBox.classList.add("active");
      doubleBox.classList.remove("active");
      doubleRadio.checked = false;
    }
  });

  doubleRadio.addEventListener("change", () => {
    if (doubleRadio.checked) {
      doubleBox.classList.add("active");
      singleBox.classList.remove("active");
      singleBox.classList.add("not-active");
      singleRadio.checked = false;
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".carousel img");
  const dots = document.querySelectorAll(".dot");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  let index = 0;

  function showSlide(i) {
    images.forEach((img) => img.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    images[i].classList.add("active");
    dots[i].classList.add("active");
  }

  next.addEventListener("click", () => {
    index = (index + 1) % images.length;
    showSlide(index);
  });

  prev.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    showSlide(index);
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      showSlide(index);
    });
  });
});
