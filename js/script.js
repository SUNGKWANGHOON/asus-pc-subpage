$(document).ready(function(){
	$(".gnb>li").mouseenter(function(){
        $(this).find(".submenu").stop().slideDown()
    })
    $(".gnb>li").mouseleave(function(){
        $(".submenu").stop().slideUp()
    })

    $(".laptabmenu li").click(function(e){
        e.preventDefault();

        let i = $(this).index();

        $(".laptabmenu li").removeClass("on");
        $(this).addClass("on");

        $(".laptoptab .laptitle").removeClass("on");
        $(".laptoptab li").eq(i).find(".laptitle").addClass("on");

        $(".tabcon").hide();
        $(".tabcon").eq(i).show();
    });

    function slide(){
    $('.slide ul').animate({left:"-1920px"},1000,function(){
        $('.slide ul').append($('.slide ul li').first())
        $('.slide ul').css({left:0});
    })
    }

    setInterval (slide,3000)

    $(".laptoptab .laptitle").click(function(e){
        e.preventDefault();

        let i = $(this).parents("li").index();

        $(".laptoptab .laptitle").removeClass("on");
        $(this).addClass("on");

        $(".laptabmenu li").removeClass("on");
        $(".laptabmenu li").eq(i).addClass("on");

        $(".tabcon").hide();
        $(".tabcon").eq(i).show();
    });

    $(".plaptop .pmain .pmenu li").click(function(e){
        e.preventDefault();

        var i = $(this).index()

        $(".plaptop .pmain .pmenu li").removeClass("on");
        $(this).addClass("on");

        $(".pheader>ul>li").hide()
        $(".pheader>ul>li").eq(i).show();       
        
        $('.pimg li').hide()
        $('.pimg li').eq(i).show()
    })
    $(".FAQ a").click(function(e) {
        e.preventDefault();

        const $clickedAnswer = $(this).next(".faq-answer");

        if ($clickedAnswer.is(":visible")) {
            $clickedAnswer.slideUp();
            $(this).find(".plus").text("+");
        } 
        else {
            $(".faq-answer").slideUp();
            $(".plus").text("+");

            $clickedAnswer.stop(true, true).slideDown();
            $(this).find(".plus").text("-");
        }
    });

})

