// Refactor this code

function getURL(dev = false, tasks = {}) {
  const base_url = `/tasks`;
  const params = new URLSearchParams();

  if (dev) {
    params.set("status", "ACTIVE");
    params.set("dev", "true");
    params.set("size", "20");
  }

  if (tasks.nextTasks) {
    params.set("hasNext", "true");
  }

  if (tasks.prevTasks) {
    params.set("hasPrev", "true");
  }
  const query = params.toString();
  const url = query ? `${base_url}?${query}` : base_url;

  return { url };
}

let result = getURL(true, { nextTasks: false, prevTasks: true });
console.log(result);
