//alert("Script file successfully accessed!");
//Event listeners
let authorLinks = document.querySelectorAll("a");
for (authorLink of authorLinks) {
    authorLink.addEventListener("click", getAuthorInfo);
}

async function getAuthorInfo() {
    var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
    myModal.show();
    let url = `/api/author/${this.id}`;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    let authorInfo = document.querySelector("#authorInfo");
    authorInfo.innerHTML =  `<h1> ${data[0].firstName} ${data[0].lastName} </h1>`;
    authorInfo.innerHTML += `<img src ="${data[0].portrait}" width="200"><br>`;
    let dob = data[0].dob.split("T")[0];
    let dod = data[0].dod.split("T")[0];
    authorInfo.innerHTML += `Born: ${dob}<br>`;
    authorInfo.innerHTML += `Died: ${dod}<br>`;
    authorInfo.innerHTML += `Country of Origin: ${data[0].country}<br>`;
    authorInfo.innerHTML += `Profession: ${data[0].profession}<br>`;
    authorInfo.innerHTML += `<p>${data[0].biography}</p><br>`;
}
