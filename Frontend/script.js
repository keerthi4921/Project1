
const API = "http://localhost:8080/api/waste-collections";

let collections = [];
let editingId = null;

const form = document.getElementById("wasteForm");
const table = document.getElementById("collectionTable");

function showMessage(message, type = "success") {
    const msg = document.getElementById("message");
    msg.textContent = message;
    msg.className = type;

    setTimeout(() => {
        msg.textContent = "";
    }, 3000);
}

async function loadCollections() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to fetch records");
        }

        collections = await response.json();

        displayCollections();
        updateDashboard();

    } catch (error) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    Backend connection failed. Start your Spring Boot application.
                </td>
            </tr>`;

        showMessage(error.message, "error");
    }
}

function displayCollections() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const filter = document.getElementById("filterType").value;

    const filtered = collections.filter(item => {

        const name = (item.citizenName || "").toLowerCase();
        const area = (item.areaName || "").toLowerCase();

        return (
            (name.includes(search) || area.includes(search)) &&
            (!filter || item.wasteType === filter)
        );
    });

    document.getElementById("recordCount").textContent =
        `${filtered.length} Records`;

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    No collection records found 🌱
                </td>
            </tr>`;
        return;
    }

    table.innerHTML = filtered.map(item => `
        <tr>
            <td>#${item.collectionId}</td>
            <td><strong>${escapeHTML(item.citizenName)}</strong></td>
            <td>${escapeHTML(item.areaName)}</td>
            <td><span class="type">${escapeHTML(item.wasteType)}</span></td>
            <td>${item.wasteQuantity} kg</td>
            <td>${item.collectionDate}</td>
            <td>${item.collectionTime}</td>
            <td>
                <button class="edit-btn"
                    onclick="editCollection(${item.collectionId})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteCollection(${item.collectionId})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function updateDashboard() {

    document.getElementById("totalCollections").textContent =
        collections.length;

    const total = collections.reduce(
        (sum, item) => sum + Number(item.wasteQuantity || 0), 0
    );

    document.getElementById("totalWaste").textContent =
        total.toFixed(2) + " kg";

    const citizens = new Set(
        collections.map(item => item.citizenName?.toLowerCase())
    );

    const areas = new Set(
        collections.map(item => item.areaName?.toLowerCase())
    );

    document.getElementById("totalCitizens").textContent =
        citizens.size;

    document.getElementById("totalAreas").textContent =
        areas.size;
}

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const data = {
        citizenName: document.getElementById("citizenName").value.trim(),
        areaName: document.getElementById("areaName").value.trim(),
        wasteType: document.getElementById("wasteType").value,
        wasteQuantity: Number(document.getElementById("wasteQuantity").value),
        collectionDate: document.getElementById("collectionDate").value,
        collectionTime: document.getElementById("collectionTime").value
    };

    if (!data.citizenName || !data.areaName ||
        !data.wasteType || !data.collectionDate ||
        !data.collectionTime || !Number.isFinite(data.wasteQuantity) ||
        data.wasteQuantity <= 0) {
        showMessage("Please enter valid collection details.", "error");
        return;
    }

    const url = editingId ? `${API}/${editingId}` : API;
    const method = editingId ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Unable to save collection. Check your API endpoints.");
        }

        showMessage(
            editingId
                ? "Collection updated successfully! ✨"
                : "New collection added successfully! 🌱"
        );

        resetForm();
        await loadCollections();

    } catch (error) {
        showMessage(error.message, "error");
    }
});

function editCollection(id) {

    const item = collections.find(
        collection => collection.collectionId === id
    );

    if (!item) return;

    editingId = id;

    document.getElementById("citizenName").value = item.citizenName;
    document.getElementById("areaName").value = item.areaName;
    document.getElementById("wasteType").value = item.wasteType;
    document.getElementById("wasteQuantity").value = item.wasteQuantity;
    document.getElementById("collectionDate").value = item.collectionDate;
    document.getElementById("collectionTime").value = item.collectionTime;

    document.getElementById("formTitle").textContent =
        "✏️ Update Collection";

    document.getElementById("submitBtn").textContent =
        "Update Collection";

    document.querySelector(".form-tag").textContent = "EDIT RECORD";

    document.getElementById("collectionForm").scrollIntoView({
        behavior: "smooth"
    });
}

async function deleteCollection(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this collection?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete collection");
        }

        showMessage("Collection deleted successfully!");

        await loadCollections();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

function resetForm() {

    form.reset();
    editingId = null;

    document.getElementById("formTitle").textContent =
        "＋ Add New Collection";

    document.getElementById("submitBtn").textContent =
        "＋ Save Collection";

    document.querySelector(".form-tag").textContent = "NEW RECORD";
}

document.getElementById("resetBtn").addEventListener("click", resetForm);

document.getElementById("searchInput").addEventListener(
    "input", displayCollections
);

document.getElementById("filterType").addEventListener(
    "change", displayCollections
);

loadCollections();
