const apiBody = document.querySelector(".api-body");
const apiUrl = "https://icanhazdadjoke.com/";

async function fetchData() {
    const res = await fetch(apiUrl, {
        headers: {
            Accept: "application/json",
        }
    });
    const data = await res.json();
    console.log(data.joke);
    apiBody.innerHTML = data.joke;
}
fetchData();

document.getElementById("fetchJoke").addEventListener("click", fetchData);