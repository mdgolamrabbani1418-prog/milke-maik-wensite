$('.hide').hide();
$('.responsive-menu').hide();

$('.show').click(function(){
    $('.responsive-menu').slideDown();
    $('.show').hide();
    $('.hide').show();
});

$('.hide').click(function(){
    $('.responsive-menu').slideUp();
    $('.hide').hide();
    $('.show').show();
});

$('.responsive-menu a').click(function(){
    $('.responsive-menu').slideUp();
    $('.hide').hide();
    $('.show').show();
});