const websiteInput = document.getElementById("website");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generate");
const saveBtn = document.getElementById("save");
const passwordList = document.getElementById("password-list");

let passwords = JSON.parse(localStorage.getItem("passwords")) || [];
displayPasswords();

// Generate random password
generateBtn.addEventListener("click", () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
    let password = "";
    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    passwordInput.value = password;
});

// Save password
saveBtn.addEventListener("click", () => {
    const website = websiteInput.value.trim();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!website || !username || !password) {
        alert("Please fill all fields!");
        return;
    }

    passwords.push({ website, username, password });
    localStorage.setItem("passwords", JSON.stringify(passwords));
    displayPasswords();

    websiteInput.value = "";
    usernameInput.value = "";
    passwordInput.value = "";
});

// Display passwords
function displayPasswords() {
    passwordList.innerHTML = "";
    passwords.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "password-item";

        const infoDiv = document.createElement("div");
        infoDiv.className = "password-info";
        infoDiv.innerHTML = `
            <strong>${item.website}</strong>
            <span>${item.username}</span>
            <span id="pass-${index}">••••••••••••</span>
        `;

        const buttonsDiv = document.createElement("div");
        buttonsDiv.className = "password-buttons";

        const showBtn = document.createElement("button");
        showBtn.textContent = "Show";
        showBtn.addEventListener("click", () => {
            const passSpan = document.getElementById(`pass-${index}`);
            if (showBtn.textContent === "Show") {
                passSpan.textContent = item.password;
                showBtn.textContent = "Hide";
            } else {
                passSpan.textContent = "••••••••••••";
                showBtn.textContent = "Show";
            }
        });

        const copyBtn = document.createElement("button");
        copyBtn.textContent = "Copy";
        copyBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(item.password);
            alert("Password copied to clipboard!");
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            passwords.splice(index, 1);
            localStorage.setItem("passwords", JSON.stringify(passwords));
            displayPasswords();
        });

        buttonsDiv.appendChild(showBtn);
        buttonsDiv.appendChild(copyBtn);
        buttonsDiv.appendChild(deleteBtn);

        div.appendChild(infoDiv);
        div.appendChild(buttonsDiv);
        passwordList.appendChild(div);
    });
}
