// Refactor this code

export function getURL(dev = false, tasks = {}) {
    let url = dev
        ? `/tasks?status=ACTIVE&dev=true&size=20`
        : '/tasks';

    let seperator = url.includes('?') ? '&' : '?';

    if (tasks.nextTasks) {
        url += `${seperator}hasNext=true`;
    } else if (tasks.prevTasks) {
        url += `${seperator}hasPrev=true`;
    }

    return { url };
}
