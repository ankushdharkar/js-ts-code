// Refactor this code

function getURL(dev = false, tasks = {}){
    let params = new URLSearchParams();

    if(tasks.prevTasks){
        params.set('hasPrev', 'true')
    }else{
        if(dev){
            params.set('status', 'ACTIVE');
            params.set('dev', 'true');
            params.set('size', '20')
        }
        if(tasks.nextTasks){
            params.set('hasNext', 'true')
        }
    }
    const queryString = params.toString();
    let url = queryString? `/tasks?${queryString}`: `/tasks`;

    return {url}
}
