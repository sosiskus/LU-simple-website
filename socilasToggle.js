$(document).ready(function () {
    $('#social-network-toggle').click(function () {
        $('#socials').toggle();

        if($('#socials').is(':visible')){

            // Scroll to the social section
            $('html, body').animate({
                // calculates the vertical position of the section and scrolls to that position.
                scrollTop: $('#socials').offset().top
            }, 500); // 500ms for smooth scrolling
        }
    });
});
