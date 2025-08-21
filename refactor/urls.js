// Refactor this code
const BASE_URL = "/tasks";
function getURL(dev = false, tasks = {}) {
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
  const url = params.toString() ? `${BASE_URL}?${params.toString()}` : BASE_URL;
  return { url };
}
