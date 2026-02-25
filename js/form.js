const YEAR = 2026;
const form = document.getElementById("activityForm");
let editId = null;

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    editId = params.get("edit");

    if (editId) {
        const activities = getActivities();
        const activity = activities.find(a => a.id === editId);
        if (activity) {
            document.getElementById("title").value = activity.title;
            document.getElementById("date").value = activity.date;
            document.getElementById("type").value = activity.type;
            document.getElementById("barangay").value = activity.barangay;
            document.getElementById("personnel").value = activity.personnel;
            document.getElementById("beneficiaries").value = activity.beneficiaries || '';
            document.getElementById("contactName").value = activity.contactName;
            document.getElementById("contactAge").value = activity.contactAge;
            document.getElementById("description").value = activity.description;
        }
    }
});

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const readerPromises = [];
    const files = document.getElementById("photos").files;

    for (let file of files) {
        const reader = new FileReader();
        const promise = new Promise(resolve => {
            reader.onload = () => resolve(reader.result);
        });
        reader.readAsDataURL(file);
        readerPromises.push(promise);
    }

    Promise.all(readerPromises).then(images => {
        const activity = {
            id: editId || generateId(YEAR),
            year: YEAR,
            title: document.getElementById("title").value,
            date: document.getElementById("date").value,
            type: document.getElementById("type").value,
            barangay: document.getElementById("barangay").value,
            personnel: document.getElementById("personnel").value,
            beneficiaries: document.getElementById("beneficiaries").value || 0,
            contactName: document.getElementById("contactName").value,
            contactAge: document.getElementById("contactAge").value,
            description: document.getElementById("description").value,
            photos: images
        };

        let activities = getActivities();
        if (editId) {
            activities = activities.map(a => a.id === editId ? activity : a);
        } else {
            activities.push(activity);
        }

        saveActivities(activities);
        alert("Activity Saved Successfully!");
        window.location.href = "records.html";
    });
});