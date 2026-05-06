const Api = "https://api-colombia.com/api/v1/TouristicAttraction";
const contenedor = document.getElementById("contenedor");

fetch(Api)
    .then(a => a.json())
    .then(data => {
        data.slice(0, 15).forEach(Turista => {
            const div = document.createElement("div");
            div.classList.add("card");

            div.innerHTML = `
                <h3>${Turista.name}</h3>
                ${Turista.images?.length > 0 
                    ? `<img src="${Turista.images[0]}" alt="${Turista.name}" width="300">` 
                    : ""}
                <p><strong>Ciudad:</strong> ${Turista.city?.name || "Sin ciudad"}</p>
                <p><strong>Longitud:</strong> ${Turista.longitude ?? "N/A"}</p>
                <p><strong>Latitud:</strong> ${Turista.latitude ?? "N/A"}</p>
                <p>${Turista.description || "Sin descripción"}</p>
            `;

            contenedor.appendChild(div);
        });
    })
    .catch(error => {
        contenedor.innerHTML += "<p>Error al cargar datos</p>";
        console.error(error);
    });