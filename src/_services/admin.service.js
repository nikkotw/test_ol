import { authHeader } from '@/_helpers'
export const adminService = {
  getLastUsers,
  getActive,
  getGmailImports,
  getLinkedinImports,
  getOliverSettings,
  getOliverVariables,
  updateWords,
  updateOliverVariables,
  insertNew,
  getOwarmStats,
  spamCheckRunTest,
  getOwarmList,
  getOwarmListTotal,
  getCampaignStepTemplates,
  getCampaignStepTemplate,
  setCampaignStepTemplate,
  deleteCampaignStepTemplate,
  getCampaignStepTemplateTypes,
  addCampaignStepTemplateTypes,
  getEmailsQueueList,
  getEmailsQueueListTotal,
  getEmailsQueueStats,
  getEmailSyncList,
  changePaymentStatus,
  sendCodeGoogle,
  getCsv,
  setCsv,
  verifyApollo,
  getLandingPage,
  updateStatusLandingPage,
  insertOliverVariables,
  getListOwarm,
  getDeliverabilityByProviderHistory,
  getTargetSalesWithoutProspectors,
  getSpamCheckStatsByTarget,
  getSpamCheckUsersByTarget,
  spamCheckHistoryByUser,
  callRingOver,
  getCallsRingOver,
  getAppointmentPrices,
  setAppointmentPrices,
  getCallsUnreachableRingOver,
  getMicrosoftLicences,
}

const apiUrl = process.env.VUE_APP_ROOT_API

function getLastUsers() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({}),
  }
  return fetch(`${apiUrl}/admin/lastusers`, requestOptions).then(handleResponse)
}

function verifyApollo() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({}),
  }
  return fetch(`${apiUrl}/admin/verifyapollo`, requestOptions).then(handleResponse)
}

function getAppointmentPrices(){
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }

  return fetch(`${apiUrl}/admin/get-appt-prices`,requestOptions,).then(handleResponse)
}

function setAppointmentPrices(appt_prices){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({appt_prices}),
  }
  return fetch(`${apiUrl}/admin/set-appt-prices`, requestOptions).then(handleResponse)
}


function getCsv(count = null) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ count }),
  }
  return fetch(`${apiUrl}/admin/getcsvapollo`, requestOptions).then(handleResponse)
}

function setCsv() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({}),
  }
  return fetch(`${apiUrl}/admin/setcsvapollo`, requestOptions).then(handleResponse)
}

function getActive() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({}),
  }
  return fetch(`${apiUrl}/admin/activecampaigns`, requestOptions).then(
    handleResponse,
  )
}

function getEmailsQueueList(model) {
  model.total = 0
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }
  return fetch(
    `${apiUrl}/admin/get-emails-queue/filtered-list`,
    requestOptions,
  ).then(handleResponse)
}

function getEmailsQueueListTotal(model) {
  model.total = 1
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }

  return fetch(
    `${apiUrl}/admin/get-emails-queue/filtered-list`,
    requestOptions,
  ).then(handleResponse)
}

function getEmailsQueueStats(model) {
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }
  return fetch(`${apiUrl}/admin/get-emails-queue/stats`, requestOptions).then(
    handleResponse,
  )
}

function getOliverSettings(wordListComplete) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(wordListComplete),
  }
  return fetch(`${apiUrl}/admin/settings`, requestOptions).then(handleResponse)
}

function updateOliverVariables(words, name) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ words, name }),
  }
  return fetch(`${apiUrl}/admin/updateolivervariable`, requestOptions).then(
    handleResponse,
  )
}

function insertOliverVariables(word, name) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ word, name }),
  }
  return fetch(`${apiUrl}/admin/insertolivervariable`, requestOptions).then(
    handleResponse,
  )
}

function getOliverVariables(name) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ name }),
  }
  return fetch(`${apiUrl}/admin/getvariables`, requestOptions).then(
    handleResponse,
  )
}

function updateWords(words, id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ words, id }),
  }
  return fetch(`${apiUrl}/admin/updatewords`, requestOptions).then(
    handleResponse,
  )
}

function getMicrosoftLicences() {
    const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/admin/microsoft-licences`, requestOptions).then(
    handleResponse,
  )
}

function insertNew(words, title, type) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ words, title, type }),
  }
  return fetch(`${apiUrl}/admin/insertwords`, requestOptions).then(
    handleResponse,
  )
}

function getGmailImports() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({}),
  }
  return fetch(`${apiUrl}/admin/gmailimports`, requestOptions).then(
    handleResponse,
  )
}

function getLinkedinImports() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({}),
  }
  return fetch(`${apiUrl}/admin/linkedinimports`, requestOptions).then(
    handleResponse,
  )
}

function getOwarmStats(model) {
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }
  return fetch(`${apiUrl}/owarm/stats`, requestOptions).then(handleResponse)
}

function getSpamCheckStatsByTarget(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id }),
  }
  return fetch(`${apiUrl}/owarm/spam-check-stats-by-target`, requestOptions).then(handleResponse)
}
function getSpamCheckUsersByTarget(target_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ target_id }),
  }
  return fetch(`${apiUrl}/owarm/spam-check-users-by-target`, requestOptions).then(handleResponse)
}
function spamCheckHistoryByUser(owarm_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ owarm_id }),
  }
  return fetch(`${apiUrl}/owarm/spam-check-history-by-user`, requestOptions).then(handleResponse)
}
function spamCheckRunTest(owarm_id, email) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ owarm_id, email }),
  }
  return fetch(`${apiUrl}/owarm/spam-check-run-test`, requestOptions).then(handleResponse)
}

function getOwarmList(model) {
  model.total = 0
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }
  return fetch(`${apiUrl}/owarm/filtered-list`, requestOptions).then(
    handleResponse,
  )
}

function getOwarmListTotal(model) {
  model.total = 1
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }

  return fetch(`${apiUrl}/owarm/filtered-list`, requestOptions).then(
    handleResponse,
  )
}

function getCampaignStepTemplates(model) {
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }

  return fetch(
    `${apiUrl}/admin/get-campaign-step-templates`,
    requestOptions,
  ).then(handleResponse)
}

function getCampaignStepTemplate(model) {
  let searchFilter = getDefault(model)
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter }),
  }

  return fetch(
    `${apiUrl}/admin/get-campaign-step-template`,
    requestOptions,
  ).then(handleResponse)
}

function setCampaignStepTemplate(template) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ template }),
  }

  return fetch(`${apiUrl}/admin/campaign-step-template`, requestOptions).then(
    handleResponse,
  )
}

function deleteCampaignStepTemplate(id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader('application/json'),
  }

  return fetch(
    `${apiUrl}/admin/campaign-step-template/${id}`,
    requestOptions,
  ).then(handleResponse)
}

function getCampaignStepTemplateTypes() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }

  return fetch(
    `${apiUrl}/admin/get-campaing-step-template-types`,
    requestOptions,
  ).then(handleResponse)
}

function addCampaignStepTemplateTypes(data) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify(data),
  }

  return fetch(
    `${apiUrl}/admin/add-campaing-step-template-types`,
    requestOptions,
  ).then(handleResponse)
}

function getEmailSyncList(active, count = null) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ active, count }),
  }

  return fetch(`${apiUrl}/admin/get-email-sync-list`, requestOptions).then(
    handleResponse,
  )
}

function getLandingPage(count = false) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  const value = (count) ? true : false
  return fetch(`${apiUrl}/admin/get-landing-page?count=${value}`, requestOptions).then(
    handleResponse,
  )
}

function getListOwarm(active, count = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/owarm/get-list-owarm?count=${count}&active=${active}`, requestOptions).then(
    handleResponse,
  )
}

function getDeliverabilityByProviderHistory() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/owarm/get-deliverability-provider-history`, requestOptions).then(
    handleResponse,
  )
}

function getTargetSalesWithoutProspectors(active, count = 0) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader('application/json'),
  }
  return fetch(`${apiUrl}/targets/get-target-sales-without-prospectors?count=${count}&active=${active}`, requestOptions).then(
    handleResponse,
  )
}

function updateStatusLandingPage(params) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ client_id: params.client_id, url: params.url }),
  }

  return fetch(`${apiUrl}/admin/update-status-landing-page`, requestOptions).then(
    handleResponse,
  )
}

function sendCodeGoogle(code) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ code }),
  }

  return fetch(`${apiUrl}/google-api/callback`, requestOptions).then(
    handleResponse,
  )
}

function callRingOver(ring_to,link,name){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ ring_to,link,name }),
  }
  return fetch(`${apiUrl}/admin/ringover-call`, requestOptions).then(
    handleResponse,
  )
}


function getCallsUnreachableRingOver(searchFilter){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter}),
  }
  return fetch(`${apiUrl}/admin/get-ringover-calls-unreachable`, requestOptions).then(
    handleResponse,
  )
}

function getCallsRingOver(searchFilter){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ searchFilter}),
  }
  return fetch(`${apiUrl}/admin/get-ringover-calls`, requestOptions).then(
    handleResponse,
  )
}

function changePaymentStatus(id, payment_status_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ id, payment_status_id }),
  }

  return fetch(`${apiUrl}/payments/change-status`, requestOptions).then(
    handleResponse,
  )
}

function getDefault(model) {
  let searchFilter = Array()
  searchFilter = {
    filters:
      model.filters !== undefined
      ? model.filters
      : undefined,
    currentPage:
      model.currentPage !== undefined
        ? JSON.stringify(model.currentPage)
        : undefined,
    cantPerPage:
      model.cantPerPage !== undefined
        ? JSON.stringify(model.cantPerPage)
        : undefined,
    total: model.total !== undefined ? JSON.stringify(model.total) : undefined,
    client_id:
      model.client_id !== undefined
        ? JSON.stringify(model.client_id)
        : undefined,
    from_owarm_id:
      model.from_owarm_id !== undefined
        ? JSON.stringify(model.from_owarm_id)
        : undefined,
    step: model.step !== undefined ? model.step : undefined,
    campaign_step_template_type_id:
      model.campaign_step_template_type_id !== undefined
        ? model.campaign_step_template_type_id
        : undefined,
    campaign_step_template_part_id:
      model.campaign_step_template_part_id !== undefined
        ? model.campaign_step_template_part_id
        : undefined,
    id: model.id !== undefined ? model.id : undefined,
    parent_id: model.parent_id !== undefined ? model.parent_id : undefined,
    language_id:
      model.language_id !== undefined ? model.language_id : undefined,
    isPreviewEmail:
      model.isPreviewEmail !== undefined ? model.isPreviewEmail : undefined,
    tag_id: model.tag_id !== undefined ? model.tag_id : undefined,
    withTags: model.withTags !== undefined ? model.withTags : undefined,
    queue_status:
      model.queue_status !== undefined ? model.queue_status : undefined,
    tab_selected:
      model.tab_selected !== undefined ? model.tab_selected : undefined,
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
