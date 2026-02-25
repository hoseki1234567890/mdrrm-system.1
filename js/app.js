const YEAR = 2026;

document.addEventListener("DOMContentLoaded", () => {
    const activities = getActivities().filter(a => a.year === YEAR);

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
});