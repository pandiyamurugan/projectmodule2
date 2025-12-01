document.querySelectorAll(".heart").forEach((heartIcon) => {

    heartIcon.addEventListener("click", () => {

        let countSpan = heartIcon.parentElement.nextElementSibling.querySelector(".count");
        let totalLikes = parseInt(countSpan.innerHTML);

        if (heartIcon.classList.contains("liked")) {
            heartIcon.classList.remove("liked");
            heartIcon.classList.replace("fa-solid", "fa-regular");
            totalLikes--;
        } else {
            heartIcon.classList.add("liked");
            heartIcon.classList.replace("fa-regular", "fa-solid");
            totalLikes++;
        }

        countSpan.innerHTML = totalLikes;
    });

});
