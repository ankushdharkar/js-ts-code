// Refactor this code
const BASE_URL = "/tasks";
function getURL(dev = false, tasks = {}) {
  let params = new URLSearchParams();
  if (dev) {
    params.set("status", "ACTIVE");
    params.set("dev", "true");
    params.set("size", "20");
  }
  if (tasks?.nextTasks) {
    params.set("hasNext", "true");
  }
  if (tasks?.prevTasks) {
    params.set("hasPrev", "true");
  }
  const query = params.toString();
  const url = query ? `${BASE_URL}${query}` : BASE_URL;
  return { url };
}
