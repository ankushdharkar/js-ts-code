// Refactor this code

function getURL(dev = false, tasks = {}) {
    let url = dev
        ? `/tasks?status=ACTIVE&dev=true&size=20`
        : '/tasks';
    // if dev is true and tasks.nextTasks is true or it exists in that case we cannot append url with one more '?' that would be treated as simple character.
    if (tasks.nextTasks) {
        url += dev ? '&hasNext=true' : '?hasNext=true';
    }

    // over here  if  prevTasks exist then you are replacing entire url irrespective of dev is true or false.whether nextTasks exist or not , if this is th logic then it is fine.
    if (tasks.prevTasks) {
        url = '/tasks?hasPrev=true';
    }
    return { url };
}



