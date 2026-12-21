function filterPrice(type, button) {
    let packages = document.querySelectorAll(".package");

    let buttons = document.querySelectorAll(".filters button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("selected");
    }

    button.classList.add("selected");

    for (let i = 0; i < packages.length; i++) {
        let price = Number(packages[i].getAttribute("data-price"));

        if (type === 0 ||
            (type === 1 && price <= 400) ||
            (type === 2 && price > 400)) {

            packages[i].style.display = "block";

        } else {
            packages[i].style.display = "none";
        }
    }
}

async function copyCode() {
    let message = document.getElementById("message");

    try {
        await navigator.clipboard.writeText("HORIZON10");

        message.textContent = "Kodi u kopjua me sukses.";

    } catch {
        message.textContent = "Kopjo manualisht kodin HORIZON10";
    }
}
