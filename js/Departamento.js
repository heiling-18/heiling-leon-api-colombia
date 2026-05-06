const Api = "https://api-colombia.com/api/v1/Department";
const contenedor = document.getElementById("contenedor");

fetch(Api)
    .then(a => a.json()) 
    .then(data => {
        data.slice(0, 15).forEach(Depart => {
            const div = document.createElement("div");
            div.classList.add("card");
            
            div.innerHTML = `
                <h3>${Depart.name}</h3>
                <p><strong>Región:</strong> ${Depart.regionId}</p>
                <p><strong>Población:</strong> ${Depart.population}</p>
                <p><strong>Superficie:</strong> ${Depart.surface}</p>
                <p>${Depart.description || "Sin descripción"}</p>
            `;

            contenedor.appendChild(div);
        });
    })
    .catch(error => {
        contenedor.innerHTML += "<p>Error al cargar datos</p>";
        console.error(error);
    });