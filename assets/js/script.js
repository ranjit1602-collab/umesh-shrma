(function($){ 

document.querySelector(".toggle").addEventListener("click", function() {
  document.querySelector(".nav-menu").classList.toggle("container__open");
});

//scroll area
  $(document).ready(function(){
      $('.scroll-area').click(function(){
          $('html').animate({
            'scrollTop' : 0,
          },700);
          return false;
      });

      $(window).on('scroll',function(){
          var a = $(window).scrollTop();
          if(a>400){
              $('.scroll-area').slideDown(300);
          }else{
              $('.scroll-area').slideUp(200);
          }
      });
  });

//header scroll
$(function(){ 
      // scroll is still position
      var scroll = $(document).scrollTop();
      var headerHeight = $('.page-header').outerHeight();
      $(window).scroll(function() {  
        var scrolled = $(document).scrollTop();     
        if (scrolled > headerHeight){
          $('.page-header').addClass('off-canvas');
        } else {
          $('.page-header').removeClass('off-canvas');}
          if (scrolled > scroll){
               // scrolling down
           $('.page-header').removeClass('fixed');
            } else {
            //scrolling up
            $('.page-header').addClass('fixed');
          }  
        scroll = $(document).scrollTop(); 
       });
    });


//video hero part
  const txts=document.querySelector(".animate-text").children,
  txtsLen=txts.length;
  let index=0;
  const textInTimer=5000,
  textOutTimer=5000;
  function animateText() {
  for(let i=0; i<txtsLen; i++){
  txts[i].classList.remove("text-in","text-out");  
  }
  txts[index].classList.add("text-in");
  setTimeout(function(){
  txts[index].classList.add("text-out");              
  },textOutTimer)
  setTimeout(function(){
  if(index == txtsLen-1){
  index=0;
  }
  else{
  index++;
  }
  animateText();
  },textInTimer); 
  }
  window.onload=animateText;

//gsap-javascript-animation
var mouse = gsap.timeline({
  scrollTrigger:{trigger:".wrapper-yourgatway,.wrapper-our-service,.wrapper-howit-work-main,.wrapper-howit-work-main ",
    scroller:"body",
    start:"top 60%",end:"bottom 50%",scrub:2,}
})

mouse.from(".wrapper-cont-client-logo ul li img",{
  x:-300,opacity:0,duration:2, stagger:1,
})

//wihout-mouser-script
var rt = gsap.timeline()
rt.from('.video-box-content',{
  x:-200,duration:0.7,delay:1,opacity:0},)

//logo-client
gsap.set(".wrapper-cont-client-logo ul li", {
  x: (i) => i *0
});
gsap.to(".wrapper-cont-client-logo ul li", {
  duration:10,
  ease: "none",
  yoyo:true,
  x: "+=200", //move each box 1480px to right
  modifiers: {
    x: gsap.utils.unitize((x) => parseFloat(x) % 200) 
  },
  repeat: -1
});

//end of gsap-javascript-animation 
  
//tab-part
$(document).ready(function(){
  
  $('ul.tabs li').click(function(){
    var tab_id = $(this).attr('data-tab');

    $('ul.tabs li').removeClass('current');
    $('.tab-content').removeClass('current');

    $(this).addClass('current');
    $("#"+tab_id).addClass('current');
  })

})


 // Faq js
  $('.faq-accordion-title').click(function() {
      $(this).parent().siblings(".faq-accordion-item").find(".faq-accordion-title").removeClass("active");
      $(this).parent().siblings(".faq-accordion-item").find(".faq-accordion-content").slideUp(250);
      $(this).toggleClass('active');
      $(this).next().slideToggle(250);
  });

//slider-of commerce is racing

// slider #2
const slick_2 = $(".india-commerce-slider");
slick_2.slick({
  dots: false,
  vertical: true,
  arrows: false,
  autoplay: true,
  cssEase: 'ease-in-out',
  touchThreshold: 100,
  verticalSwiping: true
});



//industries-slider slider
$('.industries-slider').slick({
  speed: 300,
  arrows: false,
  infinite: true,
  slidesToShow: 5,
  autoplay: true,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
        dots: false
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
         slidesToScroll: 1
      }
    }

  ]
});

//blog-slider slider

$('.blog-slider-main').slick({
  speed: 300,
  arrows: true,
  autoplay:true,
  slidesToShow: 4,
   infinite: true,
  prevArrow: $(".pp3"),
  nextArrow: $(".nn3"),
  slidesToScroll: 1,
  dots:true,
  customPaging: function (slider, i) {
    return  '<span>'+(i + 1)+'</span><span>/</span><span>' + slider.slideCount + '</span>';
        },
  responsive: [
    {
      breakpoint: 1024,
      settings: {
      slidesToShow: 2,
      slidesToScroll: 1,
      dots: false
      }
    },
    {
      breakpoint: 600,
      settings: {
      slidesToShow: 2,
      centerMode: false,
      infinite: false,
      slidesToScroll: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        speed: 300,
        autoplay: true,
        centerMode: false,
        slidesToScroll: 1
      }
    }

  ]
});


}(jQuery));

