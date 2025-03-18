function getURL(dev = false, tasks = {}) {
  if (tasks.prevTasks) {
    return { url: "/tasks?hasPrev=true" };
  }
  const commonPath = "/tasks";
  let url = dev ? `${commonPath}?status=ACTIVE&dev=true&size=20` : commonPath;

  if (tasks.nextTasks) {
    url += "&hasNext=true";
  }

  return { url };
}
