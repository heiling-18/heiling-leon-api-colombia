const Api = "https://api-colombia.com/api/v1/President";
const contenedor = document.getElementById("contenedor");

fetch(Api)
    .then(a => a.json())
    .then(data => {
        data.slice(0, 15).forEach(presidente => {
            const div = document.createElement("div");
            div.classList.add("card");

            div.innerHTML = `
                <h3>${presidente.name}</h3>
                ${presidente.images?.length > 0 
                    ? `<img src="${presidente.images[0]}" alt="${presidente.name}" width="300">` 
                    : ""}
                <p><strong>Ciudad:</strong> ${presidente.city?.name || "Sin ciudad"}</p>
                <p><strong>Longitud:</strong> ${presidente.lastName ?? "N/A"}</p>
                <p><strong>Latitud:</strong> ${presidente.startPeriodDate ?? "N/A"}</p>
                <p><strong>Latitud:</strong> ${presidente.endPeriodDate ?? "N/A"}</p>
                <p><strong>Latitud:</strong> ${presidente.politicalParty ?? "N/A"}</p>
                <p>${presidente.description || "Sin descripción"}</p>
            `;

            contenedor.appendChild(div);
        });
    })
    .catch(error => {
        contenedor.innerHTML += "<p>Error al cargar datos</p>";
        console.error(error);
    });