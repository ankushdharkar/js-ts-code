function getURL(dev = false, tasks = {}) {
  let url = '/tasks';
  const params = [];

  if (dev) {
    params.push("status=ACTIVE");
    params.push("dev=true");
    params.push("size=20");
  }

  if (tasks.prevTasks) {
    params.push("hasPrev=true");
  }

  if (tasks.nextTasks) {
    params.push("hasNext=true");
  }

  if (params.length > 0) {
    url += `?${params.join("&")}`;
  }

  return { url };
}
