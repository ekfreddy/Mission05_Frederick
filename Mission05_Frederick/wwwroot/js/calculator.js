// Wait for the document to be ready
$(document).ready(function () {

    // When the "Calculate" button is clicked...
    $("#btnCalculate").click(function () {

        // 1. Get the number of hours entered
        var hours = $("#txtHours").val();

        // 2. Get the hourly rate (convert to a decimal number)
        var rate = parseFloat($("#txtRate").val());

        // 3. Validation: Ensure hours is a positive number
        if (hours <= 0 || hours == "") {
            alert("Please enter a valid, positive number of hours.");
            $("#txtTotal").val(""); // Clear the total box
        }
        else {
            // 4. Do the math
            var total = hours * rate;

            // 5. Display the total (formatted to 2 decimal places)
            $("#txtTotal").val(total.toFixed(2));
        }
    });
});