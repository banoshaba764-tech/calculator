let display = document.querySelector(".display");

let buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.innerText;

        // Clear Button
        if (value === "C") {
            currentInput = "";
            display.innerText = "0";
        }

        // Equal Button
        else if (value === "=") {

            try {
                let result = eval(currentInput);
                display.innerText = result;
                currentInput = result.toString();
            }

            catch {
                display.innerText = "Error";
                currentInput = "";
            }
        }

        // Operators
        else if (value === "×") {
            currentInput += "*";
            display.innerText = currentInput;
        }

        else if (value === "÷") {
            currentInput += "/";
            display.innerText = currentInput;
        }

        // Numbers and other operators
        else {
            currentInput += value;
            display.innerText = currentInput;
        }

    });

});