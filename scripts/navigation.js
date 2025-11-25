
const header = document.querySelector("header");

window.addEventListener("scroll", function() {
    if (window.scrollY > header.offsetHeight){
        header.classList.add("backdrop-blur");
        return;
    }
    header.classList.remove("backdrop-blur");
});