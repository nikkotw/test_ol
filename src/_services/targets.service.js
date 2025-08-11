import { authHeader } from '@/_helpers'
export const targetsService = {
  verificateTarget,
  getAll,
  getApollo,
  addTarget,
  updatedOrderClosed,
  getTarget,
  getTargetListByClient,
  getTargetListByClientAndStatus,
  updateTarget,
  getContactedOrder,
  getCampaignForOrder,
  getApiKeys,
  getTotalTargetActive,
  addCampaignStep,
  loadCampaingStepTarget,
  getTargetMissingData,
  getActivitiesForOrder,
  updateJobWords,
  getStats,
  addOnboardingFinish,
  insertPriority,
  getTargetApolloDetails,
  getTargetContactSupply,
  getProfitability,
  getTargetListToProfitability,
  calculateDetails,
  apolloSearching,
  getLocationsApollo,
  stopThisMonth,
  setUsers,
  getNotProspectingSales,
  getClientAttribution,
  getTargetNotes,
  createTargetNote,
  changeTargetNoteStatus,
  getTargetListNotes,
  getTargetsByClientAndStatus,
  getFinishedTarget,
  editTargetNote,
  getDiagnostic,
  getOrderWarning,
  getOrderSlowingDown
}

const apiUrl = process.env.VUE_APP_ROOT_API
var lastquery = new Array()
function getAll(client_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ client_id }),
  }
  return fetch(`${apiUrl}/targets/get`, requestOptions).then(handleResponse)
}

function insertPriority(target_id, type) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id, type })
  };
  return fetch(`${apiUrl}/targets/insert-priority`, requestOptions).then(handleResponse);
}

function getOrderWarning(body){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body:JSON.stringify(body)
  };
  return fetch(`${apiUrl}/targets/get-orders-warning`, requestOptions).then(handleResponse);
}

function calculateDetails(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id })
  };
  return fetch(`${apiUrl}/targets/calculate-details`, requestOptions).then(handleResponse);
}

function getActivitiesForOrder(data, dataItem = 1) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
    //body: JSON.stringify(data),
  }
  const { startDate, endDate, target_ids, last_days, non_admin } = data;

  return fetch(
    `${apiUrl}/targets/get-activity?startDate=${startDate}&endDate=${endDate}&data_item=${dataItem}&target_ids=${target_ids}&last_days=${(last_days) ? last_days : 0}&non_admin=${(non_admin) ? non_admin : 0}`,
    requestOptions,
  ).then(handleResponse)
}

function apolloSearching() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(
    `${apiUrl}/targets/apollo-searching`,
    requestOptions,
  ).then(handleResponse)
}


function getTargetApolloDetails(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id })
  };
  return fetch(`${apiUrl}/targets/target-apollo-details`, requestOptions).then(handleResponse);
}

function getTargetNotes(targetId){
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }

  return fetch(`${apiUrl}/targets/get-target-note?target_id=${targetId}`, requestOptions)
    .then(handleResponse)
}

function getOrderSlowingDown(targetId){
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/get-target-slowing-down`, requestOptions)
    .then(handleResponse)
}

function getDiagnostic(targetId){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ targetId })
  }

  return fetch(`${apiUrl}/targets/get-target-diagnostic`, requestOptions)
    .then(handleResponse)
}

function getTargetListNotes(active, count = 0, status = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
    body: JSON.stringify(),
  }

  return fetch(`${apiUrl}/targets/get-target-list-notes?count=${count}&active=${active}&status=${status}`, requestOptions)
    .then(handleResponse)
}

function editTargetNote(target_id, target_note_id, message) {

  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id, target_note_id, message })
  };
  return fetch(
    `${apiUrl}/targets/edit-note`,
    requestOptions,
  ).then(handleResponse)
}

function createTargetNote(target_id, message) {

  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id, message })
  };
  return fetch(
    `${apiUrl}/targets/create-note`,
    requestOptions,
  ).then(handleResponse)
}

function changeTargetNoteStatus(target_id, statusTargetNote) {

  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id, target_note_status_id: statusTargetNote })
  };
  return fetch(
    `${apiUrl}/targets/change-status-note`,
    requestOptions,
  ).then(handleResponse)
}




function getStats(data) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }

  return fetch(`${apiUrl}/targets/get-stats?target_id=${data}`, requestOptions)
    .then(handleResponse)
}

function updatedOrderClosed(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data: { closed: data.closed } }),
  }
  return fetch(
    `${apiUrl}/targets/update-closed/${data.target_id}`,
    requestOptions,
  ).then(handleResponse)
}

function addTarget(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }
  return fetch(`${apiUrl}/targets/add-target`, requestOptions).then(
    handleResponse,
  )
}

function updateJobWords(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }
  return fetch(`${apiUrl}/targets/update-jobs-words`, requestOptions).then(
    handleResponse,
  )
}

function verificateTarget(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }
  return fetch(`${apiUrl}/targets/addVerification`, requestOptions).then(
    handleResponse,
  )
}

function getTarget(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id }),
  }
  return fetch(`${apiUrl}/targets/get-target`, requestOptions).then(
    handleResponse,
  )
}

function updateTarget(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(data),
  }
  return fetch(`${apiUrl}/targets/update-target`, requestOptions).then(
    handleResponse,
  )
}

function getContactedOrder(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id }),
  }
  return fetch(`${apiUrl}/targets/get-contacted-order`, requestOptions).then(
    handleResponse,
  )
}

function getCampaignForOrder(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id }),
  }
  return fetch(`${apiUrl}/targets/get-campaign-order`, requestOptions).then(
    handleResponse,
  )
}

function addOnboardingFinish(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id }),
  }
  return fetch(
    `${apiUrl}/targets/onboarding-finish`,
    requestOptions,
  ).then(handleResponse)
}

function getFinishedTarget(count, active,  oliver_sale_id = 0) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ count, oliver_sale_id, active }),
  }
  return fetch(
    `${apiUrl}/targets/get-target-finish`,
    requestOptions,
  ).then(handleResponse)
}

function addCampaignStep(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }
  return fetch(
    `${apiUrl}/targets/add-target-campaign-step`,
    requestOptions,
  ).then(handleResponse)
}

function getTargetListByClient(client_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ client_id }),
  }
  return fetch(
    `${apiUrl}/targets/get-target-list-by-client`,
    requestOptions,
  ).then(handleResponse)
}

function getTargetListByClientAndStatus(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(data),
  }
  return fetch(
    `${apiUrl}/targets/get-target-list-by-client`,
    requestOptions,
  ).then(handleResponse)
}

function getTargetsByClientAndStatus(client_id, target_status_ids) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
    body: JSON.stringify(),
  }

  const targetStatusParams = target_status_ids.join(',');

  return fetch(
    `${apiUrl}/targets/get-targets-by-client-and-status?client_id=${client_id}&target_status_id=${targetStatusParams}`,
    requestOptions,
  ).then(handleResponse)
}

function getTargetListToProfitability(active, count = 0, condition = 0, oliver_sale_id = 0, year_month = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
    body: JSON.stringify(),
  }
  return fetch(`${apiUrl}/targets/get-target-list-to-profitability?count=${count}&active=${active}&condition=${condition}&oliver_sale_id=${oliver_sale_id}&year_month=${year_month}`, requestOptions)
    .then(handleResponse)
}

function getApollo(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }
  return fetch(`${apiUrl}/targets/get-apollo`, requestOptions).then(
    handleResponse,
  )
}

function getLocationsApollo(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }
  return fetch(`${apiUrl}/targets/get-apollo-locations`, requestOptions).then(
    handleResponse,
  )
}

function getApiKeys() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/apollo-apis`, requestOptions).then(
    handleResponse,
  )
}

function getTotalTargetActive() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/total-active`, requestOptions).then(
    handleResponse,
  )
}

function loadCampaingStepTarget(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(data),
  }
  return fetch(
    `${apiUrl}/targets/load-campaing-step-target`,
    requestOptions,
  ).then(handleResponse)
}

function getTargetMissingData(active, count = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/target-missing-data?count=${count}&active=${active}`, requestOptions).then(
    handleResponse,
  )
}

function getTargetContactSupply(active, count = 0, oliver_sale_id = 0, status = 1) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/target-contact-supply?count=${count}&active=${active}&oliver_sale_id=${oliver_sale_id}&status=${status}`, requestOptions).then(
    handleResponse,
  )
}

function getProfitability(targetId, completeData = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('applicationi/json'),
  }

  return fetch(`${apiUrl}/targets/get-profitability?target_id=${targetId}&completeData=${completeData}`, requestOptions)
    .then(handleResponse)
}

function stopThisMonth(target_id, hours) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id, hours})
  };
  return fetch(`${apiUrl}/targets/stop-this-month`, requestOptions).then(handleResponse);
}


function setUsers(dataUserTarget){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ dataUserTarget })
  };

  return fetch(`${apiUrl}/targets/set-users`, requestOptions).then(handleResponse);

}

function getNotProspectingSales(active, count = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/get-not-prospecting-sales?count=${count}&active=${active}`, requestOptions).then(
    handleResponse,
  )
}

function getClientAttribution(active, count = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/get-client-attribution?count=${count}&active=${active}`, requestOptions).then(
    handleResponse,
  )
}

function handleResponse(response) {
  return response.text().then((text) => {
    const data = text && JSON.parse(text)
    if (!response.ok) {
      const error = data || response.statusText
      return Promise.reject(error)
    }
    return data
  })
}
