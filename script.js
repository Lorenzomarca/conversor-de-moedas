const selectCurrency = document.getElementById('currency');
const btnConvert = document.getElementById('convert');
let exchangeRates = {};

// Recurso do JavaScript que traduz siglas de moedas para nomes em Português
const currencyNames = new Intl.DisplayNames(['pt-BR'], { type: 'currency' });

// Função para buscar as moedas atualizadas na internet assim que a página abre
async function fetchCurrencies() {
    try {
        const response = await fetch('https://open.er-api.com/v6/latest/BRL');
        const data = await response.json();
        
        exchangeRates = data.rates;
        selectCurrency.innerHTML = '';

        for (const currency in exchangeRates) {
            if (currency !== 'BRL') {
                const option = document.createElement('option');
                option.value = currency;

                // Tenta buscar o nome por extenso. Se der erro (moeda muito rara), usa a própria sigla
                let fullName = currency;
                try {
                    fullName = currencyNames.of(currency);
                } catch (e) {
                    // Ignora o erro e mantém a sigla se o navegador não conhecer o nome da moeda
                }

                // Junta a SIGLA com o Nome por extenso (Ex: USD - Dólar americano)
                option.text = `${currency} - ${fullName}`;
                selectCurrency.appendChild(option);
            }
        }
        
        if(exchangeRates['USD']) {
            selectCurrency.value = 'USD';
        }

    } catch (error) {
        console.error("Erro ao carregar moedas:", error);
        selectCurrency.innerHTML = '<option value="">Erro de conexão. Tente novamente.</option>';
    }
}

fetchCurrencies();

btnConvert.addEventListener('click', function() {
    const amount = parseFloat(document.getElementById('amount').value);
    const currency = selectCurrency.value;

    if (isNaN(amount) || amount <= 0) {
        alert('Por favor, insira um valor válido em reais.');
        return;
    }

    if (!exchangeRates[currency]) {
        alert('As taxas de câmbio ainda não foram carregadas.');
        return;
    }

    const rate = exchangeRates[currency];
    const result = amount * rate;

    document.getElementById('result').value = result.toFixed(2);
});