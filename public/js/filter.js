const filters = document.querySelectorAll(".filter")

filters.forEach((filter) => {
    filter.addEventListener("click",()=> {
        const category = filter.getAttribute("data-category");

        window.location.href = `/listings/filters?category=${category}`;
    })
})


/*for filters*/
const filtersBar = document.getElementById("filtersBar");
const scrollLeftBtn = document.getElementById("scrollLeft");
const scrollRightBtn = document.getElementById("scrollRight");

// Scroll buttons
scrollLeftBtn.onclick = () => {
  filtersBar.scrollBy({ left: -200, behavior: "smooth" });
};

scrollRightBtn.onclick = () => {
  filtersBar.scrollBy({ left: 200, behavior: "smooth" });
};


function checkScroll() {
  scrollLeftBtn.style.display = filtersBar.scrollLeft > 0 ? "block" : "none";

  scrollRightBtn.style.display =
    filtersBar.scrollLeft + filtersBar.clientWidth < filtersBar.scrollWidth
      ? "block"
      : "none";
}

filtersBar.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);


//here window.location.href is used to redirect the user to the url with the query 
// parameter category which is then used in the backend to filter the listings based 
// on the category and render the filtered listings on the frontend.