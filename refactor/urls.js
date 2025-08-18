function getURL(dev = false, tasks = {}) {
  const baseUrl = "/tasks";
  const params = new URLSearchParams();

  if (dev) {
    params.append("status", "ACTIVE");
    params.append("dev", "true");
    params.append("size", "20");
  }

  if (tasks.nextTasks) {
    params.append("hasNext", "true");
  }

  if (tasks.prevTasks) {
    params.append("hasPrev", "true");
  }

  const query = params.toString();
  const url = query ? `${baseUrl}?${query}` : baseUrl;

  return { url };
}
