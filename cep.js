function getCEP() {
    const cep = document.getElementById('cep').value.trim(); 

    if (cep === "" || cep.length < 8) { // Verifica se está vazio ou muito curto
        alert("Digite um CEP válido.");
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                alert("CEP não encontrado!");
                document.getElementById('logradouro').textContent = "Não encontrado";
                document.getElementById('bairro').textContent = "Não encontrado";
                document.getElementById('localidade').textContent = "Não encontrado";
                document.getElementById('uf').textContent = "Não encontrado";
            } else {
                document.getElementById('logradouro').textContent = data.logradouro;
                document.getElementById('bairro').textContent = data.bairro;
                document.getElementById('localidade').textContent = data.localidade;
                document.getElementById('uf').textContent = data.uf;
            }
        })
        .catch(error => {
            alert("Erro ao consultar o CEP.");
            console.error(error);
        });
}
