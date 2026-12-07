const ciudad = document.getElementById('ciudad');
const buscar = document.getElementById('buscar');
const resultado = document.getElementById('resultado');

async function buscarCiudade(event) {
    try {
        event.preventDefault();
        resultado.textContent = "";
        if (ciudad.value.trim() === '') {
            resultado.textContent = 'Dejaste el campo en blanco. Por favor, complétalo.';
            return;
        }
    
        const value_Ciudad = ciudad.value;

        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${value_Ciudad}&count=10&language=es&format=json`;
    
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error(`Pedido recusado: ${respuesta.status}`);
        }
    
        const datos = await respuesta.json();
        if (datos.results === undefined) {
            resultado.textContent = 'Ciudad no encontrada. Revisa el nombre e inténtalo de nuevo.';
            return;
        }
    
        const loop = datos.results.map(evento => `
            <div>
                <h2>${evento.name}</h2>
                <p>${evento.country}</p>
                <div class="temperatura"></div>
            </div>
            `).join('');
    
        document.getElementById("resultado").innerHTML = loop;
    
        const latitude = datos.results[0].latitude;
        const longitude = datos.results[0].longitude;
    
        await clima(latitude, longitude);
    } catch (error) {
        resultado.textContent = "¡Error! Inténtalo de nuevo";
        console.error(error);
    }

}

async function clima(latitude, longitude) {
    const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`;

    const respuestaClima = await fetch(urlClima);
    if (!respuestaClima.ok) {
        throw new Error(`Pedido recusado: ${respuestaClima.status}`);
    }
    const datosClima = await respuestaClima.json();

    const temperatura = datosClima.current.temperature_2m;
    const tagTemperatura = document.querySelector('.temperatura');

    const codigoTemperatura = datosClima.current.weather_code;
    const condicionTemperatura = {
        "0": "Cielo despejado",
        "1": "Mayormente despejado",
        "2": "Parcialmente nublado",
        "3": "Cubierto",
        "45": "Niebla",
        "48": "Niebla con escarcha",
        "51": "Llovizna ligera",
        "53": "Llovizna moderada",
        "55": "Llovizna densa",
        "56": "Llovizna helada ligera",
        "57": "Llovizna helada densa",
        "61": "Lluvia ligera",
        "63": "Lluvia moderada",
        "65": "Lluvia fuerte",
        "66": "Lluvia helada ligera",
        "67": "Lluvia helada fuerte",
        "71": "Nevada ligera",
        "73": "Nevada moderada",
        "75": "Nevada fuerte",
        "77": "Granos de nieve",
        "80": "Chubascos ligeros",
        "81": "Chubascos moderados",
        "82": "Chubascos violentos",
        "85": "Chubascos de nieve ligeros",
        "86": "Chubascos de nieve fuertes",
        "95": "Tormenta",
        "96": "Tormenta con granizo ligero",
        "97": "Tormenta fuerte",
        "99": "Tormenta con granizo fuerte"
    };
    const resultadoTemperatura = condicionTemperatura[codigoTemperatura];

    if (resultadoTemperatura === undefined  ) {
       tagTemperatura.innerHTML = `
            <div>
                <h1>${temperatura} °C </h1>
                <h5>Clima desconocido </h5>
            </div>
        `;
    } else { 
    tagTemperatura.innerHTML = `
            <div>
                <h1>${temperatura} °C </h1>
                <h5>${resultadoTemperatura}</h5>
            </div>
            <img src="imagens/iconos_clima/${codigoTemperatura}.svg" alt="imagen del clima">
    `;
    };
}

buscar.addEventListener('click', buscarCiudade);