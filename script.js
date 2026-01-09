// ==============================HOME==============================

var swiper = new Swiper(".home-swiper", {
    spaceBetween: 30,
    centeredSlides: true,
    // autoplay: {
    //  delay: 4500,
    //  disableOnInteraction: false,
    // },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

// ==============================SHOP==============================

var swiper = new Swiper("shop.swiper", {
      slidesPerView: 4,
      spaceBetween: 10,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        924: {
          slidesPerView: 3,
          spaceBetween: 40,
        },
        1200: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
      },
    });
    
// ==============================TESTIMONIAL==============================

var swiper = new Swiper(".testimonial-swiper", {
  spaceBetween: 30,
  centeredSlides: true,
  // autoplay: {
  //  delay: 4500,
  //  disableOnInteraction: false,
  // },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// ==============================NAVLIST==============================

const menuBtn = document.querySelector(".lnr-menu");
const navlist = document.querySelector(".navlist");

  menuBtn.onclick =  function(){
    menuBtn.classList.toggle("lnr-chevron-up")
    navlist.classList.toggle("active");
  }
