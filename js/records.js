const YEAR = 2026;

document.addEventListener("DOMContentLoaded", () => {
    renderRecords();
});

function renderRecords() {
    const activities = getActivities().filter(a => a.year === YEAR);
    const tableBody = document.getElementById("recordsTable");
    tableBody.innerHTML = "";

    if (!activities.length) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;">No activities recorded for ${YEAR}.</td>
            </tr>`;
        return;
    }

    activities.sort((a,b) => new Date(b.date) - new Date(a.date));

    activities.forEach(a => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${a.date}</td>
            <td>${a.title}</td>
            <td>${a.type}</td>
            <td>${a.barangay}</td>
            <td>${a.personnel}</td>
            <td>${a.beneficiaries || '-'}</td>
            <td>
                <button class="btn" onclick="editActivity('${a.id}')">Edit</button>
                <button class="btn" onclick="deleteActivityConfirm('${a.id}')">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function editActivity(id) {
    window.location.href = `form.html?edit=${id}`;
}

function deleteActivityConfirm(id) {
    if (confirm("Delete this activity?")) {
        deleteActivity(id);
        renderRecords();
    }
}