


// //Preloader js

// var pageLoad;

// function pageLoadFunction() {
//   pageLoad = setTimeout(showPage, 2000);
// }

// function showPage() {
//   document.getElementById("preloader-background").style.display = "none";
//   document.getElementById("pageContent").style.display = "block";
// }
//   document.addEventListener('DOMContentLoaded', function() {
//     // You get the current window width
//     var width = window.innerWidth;
        
//     //Than you define the AOS settings for different widths
//     if (width <= 600) { // For example, this can be for mobile devices
//       AOS.init({
            
//         duration: 3000
//       });
//     } else if (width > 600 && width <= 900) { // And you make a condition for tablets too
//       AOS.init({
             
//         duration: 3000
//       });
//     } else { // Else for just, you know, desktops
//       AOS.init();
   
//     }
//   });
// }

// document.addEventListener('DOMContentLoaded', function() {
//   // You get the current window width
//   var width = window.innerWidth;
      
//   //Than you define the AOS settings for different widths
//   if (width <= 600) { // For example, this can be for mobile devices
//     AOS.init({
          
//       duration: 3000
//     });
//   } else if (width > 600 && width <= 900) { // And you make a condition for tablets too
//     AOS.init({
           
//       duration: 3000
//     });
//   } else { // Else for just, you know, desktops
//     AOS.init();
//     AOS.refresh();
//   }
// });


$(window).on('load',function(){
	setTimeout(function(){ // allowing 3 secs to fade out loader
	$('.page-loader').fadeOut('slow');
	},3000);
});


// Trending Game slider
$(document).ready(function(){
    $('.trendingGame').owlCarousel({
        loop:true,
        margin:15,
        nav:false,
        dots: true,
        // dotsEach:true,
        autoplay:true,
        autoplayTimeout:2000,
    autoplayHoverPause:true,
        responsive:{
            0:{
                items:2
            },
            600:{
                items:3
            },
            1000:{
                items:6
            }
        }
    })




// Portfolio Stagepadding Slider


    $('.bprotfolio').owlCarousel({   
       
        loop:true,
        margin:20,
        nav:false,
        dots: true,
        // dotsEach:true,
        autoplay:true,
        autoplayTimeout:2000,
        autoplayHoverPause:true,
        responsive:{
            0:{
                items:1,
                stagePadding: 0,
            },
            600:{
                items:1,
                stagePadding:0,
            },
            1000:{
                items:1,
                stagePadding:250
            }
            
            
        }
    });

    // testimonial slider
    $('.TestimonialSlider').owlCarousel({   
       
        loop:true,
        margin:20,
        nav:false,
        dots: false,
        // dotsEach:true,
        autoplay:true,
        autoplayTimeout:2000,
        autoplayHoverPause:true,
        responsive:{
            0:{
                items:1,
               
            },
            600:{
                items:2,
               
            },
            1000:{
                items:3,
                
            }
            
            
        }
    })
});
