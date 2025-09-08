async function getWeather() {
    var cidade = document.getElementById('city').value.trim();

    if (cidade === "") {
        alert("Digite o nome de uma cidade.");
        return;
    }

    try {
        // Primeiro, busca a cidade pelo nome para pegar lat e lon
        var geoRes = await axios.get(`https://api.openweathermap.org/geo/1.0/direct?q=${cidade},BR&limit=1&appid=64ed82577ced7f69cb1687f0ce536131`);

        if (geoRes.data.length === 0) {
            document.getElementById('temperatura').innerHTML = "Cidade não encontrada!";
            return;
        }

        var { lat, lon, name } = geoRes.data[0];

        // Agora busca o clima usando lat e lon
        var resposta = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=64ed82577ced7f69cb1687f0ce536131&lang=pt`);

        var tempCelsius = resposta.data.main.temp;
        var clima = resposta.data.weather[0].description;

        document.getElementById('temperatura').innerHTML = 
        `A temperatura atual da cidade de <strong>${name}</strong> é de <strong>${tempCelsius.toFixed(1)} °C</strong>.<br>
        Clima: <strong>${clima}</strong>.`;

    } catch (erro) {
        document.getElementById('temperatura').innerHTML = "Erro na consulta!";
        console.error(erro);
    }
}
