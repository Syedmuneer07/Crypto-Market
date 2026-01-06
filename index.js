const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let cryptoData = [];


function fetchWithThen() {
  return fetch(API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    });
}

async function fetchData() {
  try {
    const data = await fetchWithThen(); // promise consumed using async/await
    cryptoData = data;
    renderTable(cryptoData);
  } catch (error) {
    console.error("Error fetching crypto data:", error);
  }
}


fetchData();

function renderTable(data) {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  data.forEach((coin) => {
    const row = `
      <tr>
        <td><img src="${coin.image}" width="40" height="40" /></td>
        <td>${coin.name}</td>
        <td>${coin.symbol.toUpperCase()}</td>
        <td>$${coin.current_price}</td>
        <td>${coin.total_volume}</td>
        <td>${coin.market_cap}</td>
        <td>${coin.price_change_percentage_24h?.toFixed(2)}%</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

function searchCrypto() {
  const query = document.getElementById("searchInput").value.toLowerCase();

  const filteredData = cryptoData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query)
  );

  renderTable(filteredData);
}


function sortByMarketCap() {
  const sortedData = [...cryptoData].sort(
    (a, b) => b.market_cap - a.market_cap
  );
  renderTable(sortedData);
}


function sortByChange() {
  const sortedData = [...cryptoData].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  renderTable(sortedData);
}
