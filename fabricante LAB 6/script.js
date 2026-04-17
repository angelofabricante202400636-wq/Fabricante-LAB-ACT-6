const loadBtn = document.getElementById("loadBtn");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const usersContainer = document.getElementById("usersContainer");
const searchInput = document.getElementById("searchInput");
const refreshBtn = document.getElementById("rfbtn");

let users = [];

async function fetchUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
}

function createUserCard(user) {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
    `;
    return card;
}

function renderUsers(userList) {
    usersContainer.innerHTML = "";
    if (userList.length === 0) {
        usersContainer.innerHTML = "<p>No users found.</p>";
        return;
    }
    userList.forEach(user => {
        usersContainer.appendChild(createUserCard(user));
    });
}

async function loadUsers() {
    errorDiv.classList.add("hidden");
    usersContainer.innerHTML = "";
    loadingDiv.classList.remove("hidden");
    loadBtn.disabled = true;
    loadBtn.textContent = "Loading...";
    try {
        users = await fetchUsers();
        renderUsers(users);
    } catch (error) {
        errorDiv.textContent = "Error: Could not load users. Please try again.";
        errorDiv.classList.remove("hidden");
        console.error("Error fetching users:", error);
    } finally {
        loadingDiv.classList.add("hidden");
        loadBtn.disabled = false;
        loadBtn.textContent = "Load Users";
    }
}

loadBtn.addEventListener("click", loadUsers);

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase();
        renderUsers(users.filter(user => user.name.toLowerCase().includes(searchTerm)));
    });
}
searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm)
    );

    renderUsers(filtered);
});
refreshBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderUsers(users);
});
