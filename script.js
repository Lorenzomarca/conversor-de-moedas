document.getElementById('convert').addEventListener('click', function() {
            const amount = parseFloat(document.getElementById('amount').value);
            const currency = document.getElementById('currency').value;

            if (isNaN(amount) || amount <= 0) {
                alert('Por favor, insira um valor válido em reais.');
                return;
            }
let exchangeRate;
switch (currency) {
    case 'USD':
        exchangeRate = 0.1926894; // Real para Dólar Americano
        break;
    case 'EUR':
        exchangeRate = 0.1669; // Real para Euro
        break;
    case 'GBP':
        exchangeRate = 0.14187; // Real para Libra Esterlina
        break;
    case 'JPY':
        exchangeRate = 30.93146; // Real para Iene Japonês
        break;
    case 'CAD':
        exchangeRate = 0.26478; // Real para Dólar Canadense
        break;
    case 'AUD':
        exchangeRate = 0.28935; // Real para Dólar Australiano
        break;
    case 'CHF':
        exchangeRate = 0.17412; // Real para Franco Suíço
        break;
    case 'CNY':
        exchangeRate = 1.39724; // Real para Yuan Chinês
        break;
    case 'INR':
        exchangeRate = 16.1264; // Real para Rúpia Indiana
        break;
    case 'AOA':
        exchangeRate = 175.4021; // Real para Kwanza Angolano
        break;
    case 'BHD':
        exchangeRate = 0.07263; // Real para Dinar Bareinita
        break;
    case 'YER':
        exchangeRate = 48.2458; // Real para Rial Iemenita
        break;
    case 'VES':
        exchangeRate = 109.6151; // Real para Bolívar Venezuelano
        break;
    case 'IRR':
        exchangeRate = 8114.39; // Real para Rial Iraniano
        break;
    case 'IQD':
        exchangeRate = 252.541; // Real para Dinar Iraquiano
        break;
    case 'LBP':
        exchangeRate = 17260.14; // Real para Libra Libanesa
        break;
    case 'SYP':
        exchangeRate = 2505.21; // Real para Libra Síria
        break;
    case 'AFN':
        exchangeRate = 13.1539; // Real para Afegane Afegão
        break;
    case 'DZD':
        exchangeRate = 25.8527; // Real para Dinar Argelino
        break;
    case 'MAD':
        exchangeRate = 1.9162; // Real para Dirham Marroquino
        break;
    case 'TND':
        exchangeRate = 0.60237; // Real para Dinar Tunisiano
        break;

				default:
					alert('Moeda não suportada.');
					return;

			}

			const result = amount * exchangeRate;

			document.getElementById('result').value = result.toFixed(2);
        });