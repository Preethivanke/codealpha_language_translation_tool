async function translateText() {
    let text = document.getElementById("text").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;

    let url = `https://api.mymemory.translated.net/get?q=${text}&langpair=${from}|${to}`;

    let response = await fetch(url);
    let data = await response.json();

    document.getElementById("result").innerText =
        data.responseData.translatedText;
}