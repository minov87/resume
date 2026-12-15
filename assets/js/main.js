jQuery(document).ready(function($) {


    /*======= Skillset *=======*/
    
    
    $('.level-bar-inner').css('width', '0');
    
    function animateLevelBars() {

        $('.level-bar-inner').each(function() {
        
            var itemWidth = $(this).data('level');
            
            $(this).animate({
                width: itemWidth
            }, 800);
            
        });

    }

    // jQuery 3+ runs ready handlers asynchronously, so the window load
    // event may already have fired by the time this code runs.
    if (document.readyState === 'complete') {
        animateLevelBars();
    } else {
        $(window).on('load', animateLevelBars);
    }
   
    

});