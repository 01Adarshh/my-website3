// Sample user data
let users = [
    { name: "Adarsh", email: "adarsh@gmail.com", status: "Active" },
    { name: "Riya", email: "riya@gmail.com", status: "Inactive" },
    { name: "John", email: "john@gmail.com", status: "Active" },
    { name: "Meera", email: "meera@gmail.com", status: "Active" },
    { name: "Arjun", email: "arjun@gmail.com", status: "Inactive" }
];

// Load dashboard
window.onload = () => {
    loadUsers();
    loadStats();
};

// Load table
function loadUsers() {
    let table = document.getElementById("userTable");
    table.innerHTML = "";

    users.forEach(user => {
        table.innerHTML += `
           <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="status ${user.status === "Active" ? "active" : "inactive"}">
                    ${user.status}
                </span></td>
            </tr>
        `;
    });
}

// Load stats
function loadStats() {
    document.getElementById("totalUsers").innerText = users.length;
    document.getElementById("activeUsers").innerText = users.filter(u => u.status === "Active").length;
    document.getElementById("inactiveUsers").innerText = users.filter(u => u.status === "Inactive").length;
}

// Search user
function searchUser() {
    let keyword = document.getElementById("searchBox").value.toLowerCase();

    let filtered = users.filter(u =>
        u.name.toLowerCase().includes(keyword) ||
        u.email.toLowerCase().includes(keyword)
    );

    let table = document.getElementById("userTable");
    table.innerHTML = "";

    filtered.forEach(user => {
        table.innerHTML += `
           <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="status ${user.status === "Active" ? "active" : "inactive"}">
                    ${user.status}
                </span></td>
            </tr>
        `;
    });
}
