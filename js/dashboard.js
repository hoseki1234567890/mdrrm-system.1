const YEAR = 2026;

document.addEventListener("DOMContentLoaded", () => {
    const activities = getActivities().filter(a => a.year === YEAR);

    // SUMMARY CARDS
    document.getElementById("totalActivities").innerText = activities.length;
    document.getElementById("totalOperations").innerText =
        activities.filter(a => a.type === "Operation").length;
    document.getElementById("totalTrainings").innerText =
        activities.filter(a => a.type === "Training").length;
    document.getElementById("totalSeminars").innerText =
        activities.filter(a => a.type === "Seminar / IEC").length;
    document.getElementById("totalMeetings").innerText =
        activities.filter(a => a.type === "Meeting").length;
    document.getElementById("totalBeneficiaries").innerText =
        activities.reduce((sum, a) => sum + Number(a.beneficiaries || 0), 0);
    document.getElementById("totalEmergencies").innerText =
        activities.filter(a => a.type === "Medical Emergency").length;

    // RECENT ACTIVITIES TABLE
    const recentTable = document.getElementById("recentActivities");
    const sorted = activities.sort((a,b) => new Date(b.date) - new Date(a.date));
    const recent = sorted.slice(0, 10);

    recentTable.innerHTML = "";
    recent.forEach(a => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${a.date}</td>
            <td>${a.title}</td>
            <td>${a.type}</td>
            <td>${a.barangay}</td>
            <td>${a.personnel}</td>
            <td>${a.beneficiaries}</td>
        `;
        recentTable.appendChild(tr);
    });

    // PHOTO GALLERY
    const photoGallery = document.getElementById("photoGallery");
    photoGallery.innerHTML = "";
    activities.forEach(a => {
        if (a.photos && a.photos.length > 0) {
            a.photos.forEach(photo => {
                const img = document.createElement("img");
                img.src = photo;
                img.alt = a.title;
                img.style.width = "120px";
                img.style.height = "100px";
                img.style.objectFit = "cover";
                photoGallery.appendChild(img);
            });
        }
    });

    // QUICK STATS
    const quickStats = document.getElementById("quickStats");
    quickStats.innerHTML = "";

    // Most Active Barangay
    const barangayCounts = {};
    activities.forEach(a => {
        if (!barangayCounts[a.barangay]) barangayCounts[a.barangay] = 0;
        barangayCounts[a.barangay]++;
    });
    const mostActiveBarangay = Object.keys(barangayCounts).reduce((a,b) => barangayCounts[a] > barangayCounts[b] ? a : b, "N/A");
    quickStats.innerHTML += `<li>Most Active Barangay: ${mostActiveBarangay} (${barangayCounts[mostActiveBarangay] || 0} activities)</li>`;

    // Most Attended Activity
    const mostAttended = activities.reduce((prev, current) => (Number(current.beneficiaries) > (prev.beneficiaries || 0)) ? current : prev, {});
    if (mostAttended.title) {
        quickStats.innerHTML += `<li>Most Attended Activity: ${mostAttended.title} (${mostAttended.beneficiaries} beneficiaries)</li>`;
    }

    // CHARTS
    const ctxBar = document.getElementById("barChart").getContext("2d");
    const ctxPie = document.getElementById("pieChart").getContext("2d");

    // Bar Chart: Activities per Month
    const monthCounts = Array(12).fill(0);
    activities.forEach(a => {
        const month = new Date(a.date).getMonth();
        monthCounts[month]++;
    });
    new Chart(ctxBar, {
        type: "bar",
        data: {
            labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
            datasets: [{
                label: "Activities per Month",
                data: monthCounts,
                backgroundColor: "#0822b8"
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // Pie Chart: Activity Type Distribution
    const typeCounts = {};
    activities.forEach(a => {
        if(!typeCounts[a.type]) typeCounts[a.type]=0;
        typeCounts[a.type]++;
    });
    new Chart(ctxPie, {
        type: "pie",
        data: {
            labels: Object.keys(typeCounts),
            datasets: [{
                data: Object.values(typeCounts),
                backgroundColor: ["#0822b8","#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF"]
            }]
        },
        options: {
            responsive: true
        }
    });
});