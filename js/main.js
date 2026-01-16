(function ($) {
    "use strict";

    // Spinner - Hide content until page loads
    window.addEventListener('load', function() {
        var spinner = function () {
            setTimeout(function () {
                var spinnerElement = document.getElementById('spinner');
                var bodyElement = document.body;
                
                if (spinnerElement) {
                    spinnerElement.classList.remove('show');
                    spinnerElement.classList.add('hidden');
                }
                
                // Show page content after spinner hides
                if (bodyElement) {
                    bodyElement.classList.remove('loading-page');
                    bodyElement.classList.add('loaded');
                }
            }, 500); // Small delay for smooth transition
        };
        spinner();
    });
    
    // Fallback: If load event doesn't fire, use DOMContentLoaded
    document.addEventListener('DOMContentLoaded', function() {
        // Keep content hidden until fully loaded
        if (document.body) {
            document.body.classList.add('loading-page');
        }
    });
    
    // Initialize jQuery-dependent code
    $(document).ready(function() {
        // Initiate the wowjs
        new WOW().init();

        // Sticky Navbar
        $(window).scroll(function () {
            if ($(this).scrollTop() > 45) {
                $('.navbar').addClass('sticky-top shadow-sm');
            } else {
                $('.navbar').removeClass('sticky-top shadow-sm');
            }
        });

        // Back to top button
        $(window).scroll(function () {
            if ($(this).scrollTop() > 100) {
                $('.back-to-top').fadeIn('slow');
            } else {
                $('.back-to-top').fadeOut('slow');
            }
        });
        $('.back-to-top').click(function () {
            $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
            return false;
        });
    });
    
    // Navbar on scrolling
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.navbar').fadeIn('slow').css('display', 'flex');
        } else {
            $('.navbar').fadeOut('slow').css('display', 'none');
        }
    });

    // Smooth scrolling on the navbar links
    $(".navbar-nav a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 45
            }, 1500, 'easeInOutExpo');
            
            if ($(this).parents('.navbar-nav').length) {
                $('.navbar-nav .active').removeClass('active');
                $(this).closest('a').addClass('active');
            }
            
            // Close mobile menu when a nav link is clicked
            if ($(window).width() < 992) {
                $('#navbarCollapse').collapse('hide');
            }
        }
    });
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
    

    // Typed Initiate
    if ($('.typed-text-output').length == 1) {
        var typed_strings = $('.typed-text').text();
        var typed = new Typed('.typed-text-output', {
            strings: typed_strings.split('|'),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true,
            startDelay: 1000
        });
    }


    // Modal Video
    var $videoSrc;
    $('.btn-play').click(function () {
        $videoSrc = $(this).data("src");
    });
    console.log($videoSrc);
    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })
    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000,
        beginAt: function() {
            return parseInt($(this).data('count')) || 0;
        }
    });


    // Skills
    $('.skill').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: true,
        loop: true,
    });

    // Mobile menu close functionality
    // Close mobile menu when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.navbar').length) {
            $('#navbarCollapse').collapse('hide');
        }
    });

    // Close mobile menu on window resize to desktop
    $(window).resize(function() {
        if ($(window).width() >= 992) {
            $('#navbarCollapse').collapse('hide');
        }
    });

    // Ensure menu closes when clicking nav links (additional safety)
    $('.navbar-nav .nav-link').on('click', function() {
        if ($(window).width() < 992) {
            setTimeout(function() {
                $('#navbarCollapse').collapse('hide');
            }, 100);
        }
    });

})(jQuery);