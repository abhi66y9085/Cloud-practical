const buttons = document.querySelectorAll(".cat-btn");
const items = document.querySelectorAll(".img-box");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.category;

        items.forEach(item => {
            if (category === "all" || item.classList.contains(category)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });

    });
});
