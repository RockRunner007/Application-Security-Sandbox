$(document).ready(function () {
    $('#throw-error').click(function () {
        $.ajax({
            url: "/Api/ExceptionFilter/",
            success: function (result) {
                $("#error-results").text(result);
            },
            error: function(result) {
                $("#error-results").text(result.responseText);
            }
        });
    });
});