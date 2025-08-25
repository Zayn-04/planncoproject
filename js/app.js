$(document).ready(function(){

    // Start Back to top
        $(".btn-backtotops").hide();
        $(window).scroll(function(){
            let getscrolltop = $(this).scrollTop();
            // console.log(getscrolltop);

            if(getscrolltop >= 370){
                $(".btn-backtotops").fadeIn(1000);
            }else{
                $(".btn-backtotops").fadeOut(1000);
            }
        });
    // End back to top

    // Start Nav Bar
        $(window).scroll(function(){
            let getscrolltop = $(this).scrollTop();
            // console.log(getscrolltop);

            if(getscrolltop >= 200){
                $(".navbar").addClass("navmenus");
            }else{
                $(".navbar").removeClass("navmenus");
            }
        });

        $(".navbuttons").click(function(){
            $(this).toggleClass("crossxs");
        });

    // End Nav Bar


    // Start Properties Section         // no need loop in jquery, need in js (addeventlistener)
        $(".propertylists").click(function(){
            // $(this).addClass("activeitems");

            $(this).addClass("activeitems").siblings().removeClass('activeitems');

            // const filtervalue = $(this).attr('data-fliter');
            const filtervalue = $(this).data('filter');
            // console.log(filtervalue);

            if(filtervalue === "all"){
                $(".filters").show();
            }else{
                // Method 1
                // $(".filters").hide();
                // $(".filters").filter('.'+ filtervalue).show();

                // Method 2
                $(".filters").not('.'+ filtervalue).hide();
                $(".filters").filter('.'+ filtervalue).show();
            }

            // Slide
            // if(filtervalue === "all"){
            //     $(".filters").show("slide",500);
            // }else{
            //     // Method 1
            //     // $(".filters").hide();
            //     // $(".filters").filter('.'+ filtervalue).show();

                   // Method 2
            //     $(".filters").not('.'+ filtervalue).hide('slide',500);
            //     $(".filters").filter('.'+ filtervalue).show('slide',500);
            // }

        });
    // End Properties Section


    // Start Adv Selection
        $(window).scroll(function(){
            let getscrolltop = $(this).scrollTop();
            // console.log(getscrolltop);

            if(getscrolltop >= 1200){
                $(".advimages").addClass("fromlefts");
                $(".advtexts").addClass("fromrights");
            }else{
                $(".advimages").removeClass("fromlefts");
                $(".advtexts").removeClass("fromrights");
            }
        });

        // $(".navbuttons").click(function(){
        //     $(this).toggleClass("crossxs");
        // });
    // End Adv Selection


    // Start Footer Section 
        const getyear = document.getElementById("getyear");
        const getfullyear = new Date().getFullYear();
        getyear.textContent = getfullyear;
    // End Footer Section
});