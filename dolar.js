function buscarDolar() {
    fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL')
        .then(resposta => resposta.json())
        .then(economia => {
            console.log(economia);
            document.getElementById('valorAtual').innerHTML = `R$ ${parseFloat(economia.USDBRL.bid).toFixed(2)}`;
            document.getElementById('maiorValor').innerHTML = `R$ ${parseFloat(economia.USDBRL.high).toFixed(2)}`;
            document.getElementById('menorValor').innerHTML = `R$ ${parseFloat(economia.USDBRL.low).toFixed(2)}`;
        })
        .catch(erro => {
            console.error("Erro ao buscar cotação:", erro);
            document.getElementById('valorAtual').innerHTML = "Erro";
            document.getElementById('maiorValor').innerHTML = "Erro";
            document.getElementById('menorValor').innerHTML = "Erro";
        });
}

// Buscar imediatamente ao carregar a página
buscarDolar();


