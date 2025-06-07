function getURL(dev = false, tasks = {}) {
  try {
    const baseUrl = "/tasks";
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

    let url = baseUrl;
    if (params.size > 0) {
      url += "?" + params.toString();
    }

    return { url };
  } catch (error) {
    console.error("Error in getURL function:", error);
    return { url: "/tasks", error: "Failed to generate URL" };
  }
}
