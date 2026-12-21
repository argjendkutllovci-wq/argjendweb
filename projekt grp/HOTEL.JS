function filterHotels(stars, button) {
    let hotels = document.querySelectorAll(".hotel");

    let buttons = document.querySelectorAll(".filters button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("selected");
    }

    button.classList.add("selected");

    for (let i = 0; i < hotels.length; i++) {
        let rating = Number(hotels[i].getAttribute("data-stars"));

        if (stars === 0 || rating === stars) {
            hotels[i].style.display = "block";
        } else {
            hotels[i].style.display = "none";
        }
    }
}
