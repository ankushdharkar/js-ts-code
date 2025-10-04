
function getURL({dev = false, tasks = {}}) {

    const queryParams = [];
    let url = `/tasks`;

    if (dev) {
        queryParams.push("status=ACTIVE", "dev=true", "size=20");
    }

    if (tasks.nextTasks) {
        queryParams.push("hasNext=true");
    }

    if (tasks.prevTasks) {
        queryParams.push("hasPrev=true");
    }
    
    if (queryParams.length > 0) {
        url += `?${queryParams.join("&")}`;
    }
    return { url };
}