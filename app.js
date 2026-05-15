// Traffic Signal Checker Function
function signalChecker() {
    const color = document.getElementById("colorInput").value.toLowerCase();
    const message = document.getElementById("message");

    // Reset lights
    document.querySelectorAll('.light').forEach(light => light.classList.remove('active'));

    // Define messages and actions
    const signals = {
        red: { msg: "Must Stop", light: "red-light" },
        yellow: { msg: "Ready To Move", light: "yellow-light" },
        green: { msg: "Move Now", light: "green-light" }
    };

    if (signals[color]) {
        message.textContent = signals[color].msg;
        document.getElementById(signals[color].light).classList.add('active');
    } else {
        message.textContent = "Please select a valid signal color.";
    }
}