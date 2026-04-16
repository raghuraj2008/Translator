async function translateText(){

const key = document.getElementById("key").value;
const location = document.getElementById("location").value;
const text = document.getElementById("text").value;
const language = document.getElementById("language").value;

const endpoint = "https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&to=" + language;

const response = await fetch(endpoint,{
method:"POST",
headers:{
"Ocp-Apim-Subscription-Key": key,
"Ocp-Apim-Subscription-Region": location,
"Content-type": "application/json"
},
body: JSON.stringify([
{
"Text": text
}
])
})

const data = await response.json();

document.getElementById("result").innerText = data[0].translations[0].text;

}