// Refactor this code

function getURL(dev = false, tasks = {}) {
    let baseeURL = '/tasks';
    let queryParams = [];
  
    if (dev) {
      queryParams.push('status=ACTIVE', 'dev=true', 'size=20');
    }
  
    if (tasks.nextTasks) {
      queryParams.push('hasNext=true');
    }
  
    if (tasks.prevTasks) {
      queryParams.push('hasPrev=true');
    }
  
    const query = queryParams.length > 0 ? `?${params.join('&')}` : '';
    return baseeURL + query;
  }
  