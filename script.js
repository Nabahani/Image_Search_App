const accessKey = "9JbOEJKhYXGNxhjdjvwi5S2CG7pMGi200imDP2gtNms";
const formEl = document.querySelector("form");
const searchInput = document.getElementById("search-input");
const searchResults = document.querySelector(".search-results");
const showMoreEl = document.getElementById("show-more");

let page = 1;

async function searchImages() {
    const inputData = searchInput.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    console.log(url);
    const response = await fetch(url);
    const data = await response.json();
    const results = data.results;
    console.log(results);

    if (page === 1) {
        searchResults.textContent = "";
    }

    results.map(result => {
        const imageWrapper = document.createElement("div");
        imageWrapper.classList.add("search-result");
        const image = document.createElement("img");
        console.log(result)
        image.src = result.urls.small;
        image.alt = result.alt_description;
        const imageLink = document.createElement("a");
        imageLink.href = result.links.html;
        imageLink.target = "_blank";
        imageLink.textContent = result.alt_description;

        imageWrapper.appendChild(image);
        imageWrapper.appendChild(imageLink);
        searchResults.appendChild(imageWrapper);
    })

    showMoreEl.style.display = "block";
    page++;
}

formEl.addEventListener("submit", (event) => {
    page = 1;
    event.preventDefault();
    searchImages();
})

showMoreEl.addEventListener("click", () => {
    searchImages();
})