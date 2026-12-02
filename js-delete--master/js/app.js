const userform = document.querySelector("#userform");
const cardsContainer = document.querySelector("#cards-container");
let users = JSON.parse(localStorage.getItem("users")) || [];

renderCards(users, cardsContainer);

userform.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = userform.elements.name.value;
    const lastname = userform.elements.lastname.value;
    const phonenumber = userform.elements.phonenumber.value;

   
    if (phonenumber.length !== 11 || isNaN(phonenumber)) {
        alert("لطفاً یک شماره تلفن معتبر ۱۱ رقمی وارد کنید.");
        return; 
    }

    
    const isDuplicate = users.some((user) => user.phonenumber === phonenumber);
    if (isDuplicate) {
        alert("این شماره تلفن قبلاً در سیستم ثبت شده است!");
        return; 
    }

    const newuser = {
        id: Date.now(),
        Name: name,
        lastname: lastname,
        phonenumber: phonenumber
    };

    users.push(newuser);
    saveAndRender();
    userform.reset();
});

function saveAndRender() {
    localStorage.setItem("users", JSON.stringify(users));
    renderCards(users, cardsContainer);
}

function renderCards(list, placeholder) {
    placeholder.innerHTML = "";

    list.forEach((user) => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <h2>${user.Name}</h2>
            <p>lastname: ${user.lastname}</p>
            <p>phonenumber: ${user.phonenumber}</p>
            <button class="delete-btn" data-id="${user.id}">Delete</button>
        `;

        placeholder.appendChild(div);
        
        console.log(`Hello dear ${user.Name}, welcome!`);
    });
}

cardsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        const idToDelete = Number(e.target.getAttribute("data-id"));
        deleteUser(idToDelete);
    }
});

function deleteUser(id) {
    users = users.filter((user) => user.id !== id);
    saveAndRender();
}
