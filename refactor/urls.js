// Refactor this code

function getURL(dev = false, tasks = {}) {

    const url = new URL("/tasks", "http://localhost");

    if (dev) {
        url.searchParams.set("status", "ACTIVE");
        url.searchParams.set("dev", "true");
        url.searchParams.set("size", "20");
    }

    if (tasks.nextTasks) {
        url.searchParams.set("hasNext", "true");
    }

    if (tasks.prevTasks) {
        url.searchParams.set("hasPrev", "true");
    }

    // if we want we can make it more dynamic by looping through the task object
    // for (let key in tasks) {
    //     if (tasks[key]) {
    //         url.searchParams.set(key, tasks[key]);
    //     }
    // }

    return { url: url.pathname + url.search };
}
