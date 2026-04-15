// Refactor this code

function getURL(dev = false, tasks = {}) {
    if(dev) {
        return { url: `/tasks?status=ACTIVE&dev=true&size=20` }
    }

    const safeTasks = tasks || {};
    let params = new URLSearchParams();

    if (safeTasks.nextTasks) {
        params.append('hasNext', 'true');
    }

    if (safeTasks.prevTasks) {
        params.append('hasPrev', 'true');
    }

    const queryParams = params.toString();
    const url = queryParams ? `/tasks?${queryParams}` : `/tasks`;
    return { url };
}
