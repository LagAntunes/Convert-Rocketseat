const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

// Valores das moedas hoje
const USD = 5.35;
const EUR = 6.25;
const GBP = 7.19;

// Captura o valor do input
amount.addEventListener("input", () => {
  // Remove caracteres não numéricos
  const hasCaractersHegex = /\D+/g;
  amount.value = amount.value.replace(hasCaractersHegex, "");
});

// Captura o evento de submit do form
form.onsubmit = (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$");
      break;
    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, GBP, "£");
      break;
    default:
      alert("Moeda não suportada");
  }
};

// Função para converter moedas
function convertCurrency(amount, price, symbol) {
  try {
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;
    let total = amount * price;
    result.textContent = `${formatCurrencyBRL(total)}`;
    footer.classList.add("show-result");
  } catch (error) {
    footer.classList.remove("show-result");
    console.log(error);
    alert("Erro ao converter moeda");
  }
}

// Função para formatar moedas para Real brasileiro
const formatCurrencyBRL = (value) => {
  return Number(value).toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
};
