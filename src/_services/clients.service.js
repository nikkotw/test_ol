import { authHeader } from '@/_helpers'
export const clientsService = {
  getAll,
  getBilling,
  modifyCredit,
  modifyTrial,
  create,
  verifyHash,
  getUserTeam,
  setParameters,
  getPriceMeeting,
  setAgency,
  getAgency,
  deleteAgency,
  getProposalAgency,
  searchAgencies,
  searchAgenciesTotal,
  importWord,
  deleteWords,
  getBlacklist,
  getNylasEmails,
  getCalendarNylas,
  getAllCalendarNylas,
  setExistantCalendar,
  getClientActivity,
  getEmailActivity,
  sendToCrm,
  getBlacklistTotal,
  getApolloDomain,
  regenerateEvent,
  deleteAllBlacklist,
  getBdrClients,
  getColdMeetingRate,
  getColdMeetingRateByTarget,
  assignUserOliverExecutiveToClient,
  updateFormation,
}

const apiUrl = process.env.VUE_APP_ROOT_API

function importWord(domains) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(domains),
  }

  return fetch(
    `${apiUrl}/clients/import-excluded-domains`,
    requestOptions,
  ).then(handleResponse)
}


function regenerateEvent(data) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({data})
    };
    return fetch(`${apiUrl}/clients/generate-event`, requestOptions).then(handleResponse);
}

function getAllCalendarNylas(filters) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({filters}),
  }
  return fetch(`${apiUrl}/clients/get-all-calendar-nylas`, requestOptions).then(
    handleResponse,
  )
}

function getClientActivity(client_id, thisweek) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ client_id, thisweek }),
  }
  return fetch(`${apiUrl}/clients/client-activity`, requestOptions).then(
    handleResponse,
  )
}

function getEmailActivity(user_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ user_id }),
  }
  return fetch(`${apiUrl}/clients/email-activity`, requestOptions).then(
    handleResponse,
  )
}

function sendToCrm(id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ id }),
  }
  return fetch(`${apiUrl}/clients/send-to-crm`, requestOptions).then(
    handleResponse,
  )
}

function getCalendarNylas() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({}),
  }
  return fetch(`${apiUrl}/clients/get-calendar-nylas`, requestOptions).then(
    handleResponse,
  )
}

function assignUserOliverExecutiveToClient(account_executive_user_id, client_id){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ account_executive_user_id, client_id }),
  }
  return fetch(`${apiUrl}/clients/assign-account-executive`, requestOptions).then(
    handleResponse,
  )
}

function setExistantCalendar(nylasAccount, calendar_link) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ nylasAccount, calendar_link }),
  }
  return fetch(`${apiUrl}/clients/set-calendar-nylas`, requestOptions).then(
    handleResponse,
  )
}

function getNylasEmails(user_id, limit, page) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ user_id, limit, page }),
  }
  return fetch(`${apiUrl}/users/get-nylas-emails`, requestOptions).then(
    handleResponse,
  )
}

function deleteWords() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(),
  }

  return fetch(`${apiUrl}/clients/delete-words`, requestOptions).then(
    handleResponse,
  )
}

function deleteAllBlacklist() {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader('application/json'),
    body: JSON.stringify(),
  }

  return fetch(`${apiUrl}/clients/delete-all-blacklist`, requestOptions).then(
    handleResponse,
  )
}

function getAll() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/clients/`, requestOptions).then(handleResponse)
}

function getPriceMeeting() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/clients/price-meeting`, requestOptions).then(
    handleResponse,
  )
}
function getBdrClients(data){
    const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }
  return fetch(
    `${apiUrl}/clients/get-bdr-clients`,
    requestOptions,
  ).then(handleResponse)

}
function getBilling(date, type) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(
    `${apiUrl}/billings/?dateRange=${date}&type=${type}`,
    requestOptions,
  ).then(handleResponse)
}

function getUserTeam(user_id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }

  return fetch(
    `${apiUrl}/clients/all-users-team/${user_id}`,
    requestOptions,
  ).then(handleResponse)
}

function create(company, website) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ company, website }),
  }

  return fetch(`${apiUrl}/clients/create`, requestOptions).then(handleResponse)
}

function setParameters(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(data),
  }

  return fetch(`${apiUrl}/clients/parameters`, requestOptions).then(
    handleResponse,
  )
}

function modifyCredit(id, amount, description, target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ id, amount, description , target_id}),
  }

  return fetch(`${apiUrl}/clients/modify-credit`, requestOptions).then(
    handleResponse,
  )
}

function modifyTrial(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }

  return fetch(`${apiUrl}/clients/modify-trial`, requestOptions).then(
    handleResponse,
  )
}

function verifyHash(hash) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ hash }),
  }

  return fetch(`${apiUrl}/clients/verify-hash`, requestOptions).then(
    handleResponse,
  )
}

function setAgency(model) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ model }),
  }

  return fetch(`${apiUrl}/clients/agency`, requestOptions).then(handleResponse)
}

function getAgency(clientId) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }

  return fetch(`${apiUrl}/clients/agency/${clientId}`, requestOptions).then(
    handleResponse,
  )
}

function deleteAgency(data) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader('application/json'),
    body: JSON.stringify({ data }),
  }

  return fetch(`${apiUrl}/clients/agency`, requestOptions).then(handleResponse)
}

function getProposalAgency(clientHash) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }

  return fetch(
    `${apiUrl}/clients/proposal/agency/${clientHash}`,
    requestOptions,
  ).then(handleResponse)
}

function searchAgencies(model) {
  model.total = 0
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }

  return fetch(`${apiUrl}/clients/get-agencies`, requestOptions).then(
    handleResponse,
  )
}

function searchAgenciesTotal(model) {
  model.total = 1
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }

  return fetch(`${apiUrl}/clients/get-agencies`, requestOptions).then(
    handleResponse,
  )
}

function getBlacklist(page) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/clients/blacklist/${page}`, requestOptions).then(
    handleResponse,
  )
}

function getBlacklistTotal() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/clients/blacklist-total`, requestOptions).then(
    handleResponse,
  )
}

function getColdMeetingRate(clients) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ clients }),
  }

  return fetch(`${apiUrl}/clients/cold-meeting-rate`, requestOptions).then(
    handleResponse,
  )
}

function getColdMeetingRateByTarget(targets) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ targets }),
  }

  return fetch(`${apiUrl}/clients/cold-meeting-rate-target`, requestOptions).then(
    handleResponse,
  )
}

function updateFormation(client_id, formation){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ client_id, formation }),
  }

  return fetch(`${apiUrl}/clients/update-formation`, requestOptions).then(
    handleResponse,
  )
}

//
function getApolloDomain(data,token) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data,token }),
  }

  return fetch(`${apiUrl}/clients/check-apollo-domain`, requestOptions).then(
    handleResponse,
  )
}

function getDefault(model) {
  let searchFilter = Array()
  searchFilter = {
    clientSubscriptions: model.clientSubscriptions !== undefined ? JSON.stringify(model.clientSubscriptions) : undefined,
    oliver_sale: model.oliver_sale !== undefined ? JSON.stringify(model.oliver_sale) : undefined,
    fullstats: model.fullstats !== undefined ? JSON.stringify(model.fullstats) : undefined,
    currentPage:
      model.currentPage !== undefined
        ? JSON.stringify(model.currentPage)
        : undefined,
    cantPerPage:
      model.cantPerPage !== undefined
        ? JSON.stringify(model.cantPerPage)
        : undefined,
    total: model.total !== undefined ? JSON.stringify(model.total) : undefined,
    clientStatusId:
      model.clientStatusId !== undefined
        ? JSON.stringify(model.clientStatusId)
        : undefined,
    getcomplete:
      model.getcomplete !== undefined
        ? JSON.stringify(model.getcomplete)
        : undefined,
    filters:
      model.searchFilter !== undefined ? model.searchFilter.filters : undefined,
    order: model.order !== undefined ? model.order : undefined,
  }
  return searchFilter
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
