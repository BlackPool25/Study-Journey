const btn = document.getElementById("submit-btn");

btn.addEventListener("click", () => {
    btn.classList.add("loading__anim");

    setTimeout( () => {
        btn.classList.remove('loading__anim');
        alert("done");
    }, 3000);
});