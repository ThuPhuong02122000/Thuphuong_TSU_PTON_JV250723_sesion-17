
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            currentInput = "";
            display.value = "";
        }
        else if (value === "=") {
            try {
                // Kiểm tra chia cho 0
                if (currentInput.includes("/0")) {
                    throw "Lỗi: chia cho 0!";
                }
                currentInput = eval(currentInput).toString();
                display.value = currentInput;
            } catch (error) {
                display.value = error || "Lỗi!";
                currentInput = "";
            }
        }
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});