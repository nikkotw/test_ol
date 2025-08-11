import { authHeader } from '@/_helpers';
export const notificationService = {
    getTasks,
    getAllTasks,
    getTasksPopup,
    removeNotification,
    getBdrTaskList,
    getBdrNewTaskList,
    closeTask,
    openTask,
    getNotificationsByClient,
    getBdrAnswersEmail,
    setNewColdphoning,
    setTaskFake,
    setTaskScore,
};

const apiUrl = process.env.VUE_APP_ROOT_API;
var lastquery = new Array();

function getNotificationsByClient(data) {
  const requestOptions = {
      method: 'POST',
      headers: authHeader('application/json'),
      body: JSON.stringify( data )
  };
  return fetch(`${apiUrl}/notifications/notifications-by-client`, requestOptions).then(handleResponse);
}

function getTasks(id) {
    const requestOptions = {
        method: 'GET',
        headers: authHeader('application/json'),
    };
    return fetch(`${apiUrl}/notifications/tasks/${id}`, requestOptions).then(handleResponse);
}

function getAllTasks(notification_status_id) {
    const requestOptions = {
        method: 'GET',
        headers: authHeader('application/json'),
    };
    return fetch(`${apiUrl}/notifications/tasks/all/${notification_status_id}`, requestOptions).then(handleResponse);
}


function closeTask(id, pending, link_id, task_output = null) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({notification_status_id:2, pending,link_id, task_output})
    };

    return fetch(`${apiUrl}/notifications/${id}/change-status`, requestOptions).then(handleResponse);
}

function openTask(id,pending,link_id) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({notification_status_id:1,pending,link_id})
    };

    return fetch(`${apiUrl}/notifications/${id}/change-status`, requestOptions).then(handleResponse);
}

function removeNotification(id) {

    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({id})
    };

    return fetch(`${apiUrl}/notifications/${id}/delete`, requestOptions).then(handleResponse);
}


function getBdrTaskList(searchFilter) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({searchFilter})
    };
    return fetch(`${apiUrl}/notifications/bdr-tasks`, requestOptions).then(handleResponse);
}

function getBdrNewTaskList(searchFilter) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({searchFilter})
    };
    return fetch(`${apiUrl}/notifications/bdr-new-tasks`, requestOptions).then(handleResponse);
}

function getBdrAnswersEmail(searchFilter) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({searchFilter})
    };
    return fetch(`${apiUrl}/notifications/bdr-answers-email`, requestOptions).then(handleResponse);
}


function getTasksPopup() {
    const controller = new AbortController();
    const signal = controller.signal;

    if(lastquery['search'] == undefined || lastquery['search'] == false){
        lastquery['search'] = true
        const requestOptions = {
            method: 'GET',
            headers: authHeader('application/json'),
        };

        const promise = fetch(`${apiUrl}/notifications/type/1/seconds/19`, requestOptions)
                .then((response) => {
                        lastquery['search'] = false;
                        return response.text().then(text => {
                            const data = text && JSON.parse(text);
                            if (!response.ok) {
                                const error = data || response.statusText;
                                return Promise.reject(error);
                            }
                            return data;
                        });
                    })
                .catch((err) => {
                    lastquery['search'] = false
                });


        return promise

    }else{
        return Promise.reject(800);
    }

}

function setNewColdphoning(link_id, business_contact_id){
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({link_id, business_contact_id})
    };
    return fetch(`${apiUrl}/notifications/new-coldphoning`, requestOptions).then(handleResponse);
}

function setTaskFake(notification_id, task_fake){
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({notification_id, task_fake})
    };
    return fetch(`${apiUrl}/notifications/set-task-fake`, requestOptions).then(handleResponse);
}

function setTaskScore(notification_id, task_score){
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({notification_id, task_score})
    };
    return fetch(`${apiUrl}/notifications/set-task-score`, requestOptions).then(handleResponse);
}

function handleResponse(response) {
    return response.text().then(text => {
        const data = text && JSON.parse(text);
        if (!response.ok) {
            const error = data || response.statusText;
            return Promise.reject(error);
        }
        return data;
    });
}
