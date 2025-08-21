/**
 * Generates a URL for tasks endpoint with query parameters
 * @param {boolean} dev - Whether to use development mode
 * @param {Object} options - Configuration options
 * @param {boolean} [options.nextTasks] - Whether to include next tasks
 * @param {boolean} [options.prevTasks] - Whether to include previous tasks
 * @returns {string} The generated URL
 */
function getURL(dev = false, { nextTasks = false, prevTasks = false } = {}) {
  const baseUrl = "/tasks";
  const params = new URLSearchParams();

  if (dev) {
    params.set("status", "ACTIVE");
    params.set("dev", "true");
    params.set("size", "20");
  }

  if (nextTasks) {
    params.set("hasNext", "true");
  }

  if (prevTasks) {
    params.set("hasPrev", "true");
  }

  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}
