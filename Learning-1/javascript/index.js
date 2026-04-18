let url = "https://api.jikan.moe/v4/anime";

fetch(url)
.then((response) => response.json())
.then((data) => {
    console.log(data);

    data.data.forEach((anime) => {
        if(anime.mal_id !== 43) {
            document.getElementById("cards").innerHTML += `
            <div class="animes col-lg-2 col-md-4 col-sm-6">
                <img class="card-img-top" 
                src="${anime.images.jpg.image_url}" 
                alt="${anime.title}"
                style="width: 100%; height: 80%; object-fit: cover;">
                <a href="./content.html" 
                    style="text-decoration: none; color: black;">
                    <h2 style="
                    font-weight: bold; 
                    margin-top: 10px;
                    font-size: 1.2em;">
                        ${anime.title}
                    </h2>
                </a>
            </div>
            `
        }
    });
})