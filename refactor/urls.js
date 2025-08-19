// Refactor this code

function getURL(dev = false, tasks = {}) {
    const base = "/task"
    const params = new URLSearchParams()

    if (tasks.nextTasks) {
        params.set('status',"ACTIVE")
        params.set('dev',"true")
        params.set('size',"20")
    }

    if (tasks.prevTasks) {
        params.set("hasPrev","true")
    }

    if(tasks.nextTasks){
        params.set("hasNext","true")
    }

    const query = params.toString()
    return {url:query?`${base}?${query}`:base}
}
