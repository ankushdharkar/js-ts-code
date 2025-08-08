// Refactor this code

function generateURL(dev = false, tasks = {}) {
    let url = dev
        ? `/tasks?status=ACTIVE&dev=true&size=20`
        : '/tasks';

    const params = [];

    if (tasks.nextTasks) {
        params.push('hasNext=true');
    }

    if (tasks.prevTasks) {
        params.push('hasPrev=true');
    }

    if (params.length) {
        url += url.includes('?') ? '&' : '?';
        url += params.join('&');
    }

    return { url };
}

