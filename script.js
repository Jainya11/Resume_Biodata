
$(document).ready(function() {

    // Fade in the heading
    $("header h1").hide();
    $("header h1").fadeIn(1500);

    // Navigation hover effect
    $("nav a").hover(
        function() {
            $(this).css("color", "yellow");
        },
        function() {
            $(this).css("color", "white");
        }
    );

    // Welcome message on clicking home heading
    $(".home h2").click(function() {
        alert("Welcome to my personal website!");
    });

    // Button hover effect
    $(".btn").hover(
        function() {
            $(this).css("opacity", "0.8");
        },
        function() {
            $(this).css("opacity", "1");
        }
    );

});
