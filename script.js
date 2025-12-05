$(document).ready(function(){ 
var header=$("header"); 
var stickyPoint=header.offset().top; 
function handleStickyHeader(){ 
if(window.pageYOffset>stickyPoint){header.addClass("sticky-nav");} 
else{header.removeClass("sticky-nav");} 
} 
$(window).scroll(handleStickyHeader); 
});