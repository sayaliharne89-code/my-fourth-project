JavaScript
alert("JS is working");

const apiKey ="bc641572ef9f1885caa69c84ff6d81ad";
const city = "Aurangabad";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
  .then(response => response.json())
  .then(data => {
      alert("Temp: " + data.main.temp + "°C");
  })
  .catch(error => {
      alert("Error: " + error);
  });
.then(data => {
    alert(JSON.stringify(data));
})