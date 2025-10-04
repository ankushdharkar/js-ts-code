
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





// test cases

// 1. Default: no dev, no tasks
console.log("Case 1:", getURL({}));
/*
Expected:
{ url: '/tasks' }
*/

// 2. Dev = true, no tasks
console.log("Case 2:", getURL({ dev: true }));
/*
Expected:
{ url: '/tasks?status=ACTIVE&dev=true&size=20' }
*/

// 3. Dev = true, with nextTasks
console.log("Case 3:", getURL({ dev: true, tasks: { nextTasks: "next" } }));
/*
Expected:
{ url: '/tasks?status=ACTIVE&dev=true&size=20&hasNext=true' }
*/

// 4. Dev = true, with prevTasks
console.log("Case 4:", getURL({ dev: true, tasks: { prevTasks: "prev" } }));
/*
Expected:
{ url: '/tasks?status=ACTIVE&dev=true&size=20&hasPrev=true' }
*/

// 5. Dev = true, with both next and prev
console.log("Case 5:", getURL({ dev: true, tasks: { nextTasks: "next", prevTasks: "prev" } }));
/*
Expected:
{ url: '/tasks?status=ACTIVE&dev=true&size=20&hasNext=true&hasPrev=true' }
*/

// 6. Non-dev, with nextTasks only
console.log("Case 6:", getURL({ dev: false, tasks: { nextTasks: "next" } }));
/*
Expected:
{ url: '/tasks?hasNext=true' }
*/

// 7. Non-dev, with prevTasks only
console.log("Case 7:", getURL({ dev: false, tasks: { prevTasks: "prev" } }));
/*
Expected:
{ url: '/tasks?hasPrev=true' }
*/

// 8. Non-dev, with both next and prev
console.log("Case 8:", getURL({ dev: false, tasks: { nextTasks: "next", prevTasks: "prev" } }));
/*
Expected:
{ url: '/tasks?hasNext=true&hasPrev=true' }
*/