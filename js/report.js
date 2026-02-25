const YEAR = 2026;

document.addEventListener("DOMContentLoaded", () => {
    const activities = getActivities().filter(a => a.year === YEAR);

    document.getElementById("rTotalActivities").innerText = activities.length;
    document.getElementById("rOperations").innerText = activities.filter(a => a.type === "Operation").length;
    document.getElementById("rTrainings").innerText = activities.filter(a => a.type === "Training").length;
    document.getElementById("rSeminars").innerText = activities.filter(a => a.type === "Seminar / IEC").length;
    document.getElementById("rMeetings").innerText = activities.filter(a => a.type === "Meeting").length;
    document.getElementById("rBeneficiaries").innerText = activities.reduce((sum,a) => sum + Number(a.beneficiaries || 0),0);

    const table = document.getElementById("reportTable");
    const narrativeSection = document.getElementById("narrativeSection");
    const photoSection = document.getElementById("photoSection");

    activities.forEach(a => {
        // Table row
        table.innerHTML += `
            <tr>
                <td>${a.date}</td>
                <td>${a.title}</td>
                <td>${a.type}</td>
                <td>${a.barangay}</td>
                <td>${a.personnel}</td>
                <td>${a.beneficiaries || '-'}</td>
            </tr>
        `;

        // Narrative
        narrativeSection.innerHTML += `
            <p><strong>${a.title}</strong> (${a.date}) – ${a.description || '-'}</p>
        `;

        // Photos
        if (a.photos && a.photos.length > 0) {
            photoSection.innerHTML += `<h4>${a.title} (${a.date})</h4>`;
            a.photos.forEach(photo => {
                photoSection.innerHTML += `<img src="${photo}" alt="photo" style="width:150px; height:auto;">`;
            });
        }
    });
});