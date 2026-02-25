const STORAGE_KEY = "mdrrmo_activities";

function getActivities() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveActivities(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function deleteActivity(id) {
    let activities = getActivities();
    activities = activities.filter(a => a.id !== id);
    saveActivities(activities);
}

function generateId(year) {
    const activities = getActivities().filter(a => a.year === year);
    const number = activities.length + 1;
    return `ACT-${year}-${String(number).padStart(4,'0')}`;
}