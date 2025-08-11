import { authHeader } from "@/_helpers";

export const bookersService = {
  getBookerPayments,
  bookerPaymentChangeStatus,
  bookerCreateAccount,
  updateMeetingBookers,
  getConfigContract,
  applyNonWorkingAllBookers,
  getOrderDistribution,
  unassignTargetOfBooker,
  getTargetsToAssing,
  assignTargetOfBooker,
  getBookerManager,
  removeInteraction,
  getBookerPipe,
  getBookerDailyReports,
  getBookerPipeStats,
  getBookerRanking,
  queueBookerNotification,
};

const apiUrl = process.env.VUE_APP_ROOT_API;

function getConfigContract() {
  const requestOptions = {
    method: "GET",
    headers: authHeader("application/json"),
  };
  return fetch(`${apiUrl}/bookers/my-config`, requestOptions).then(handleResponse)
}

function updateMeetingBookers(payment_id, meetings_booked) {
  const requestOptions = {
    method: "POST",
    headers: authHeader("application/json"),
    body: JSON.stringify({ payment_id, meetings_booked }),
  };
  return fetch(
    `${apiUrl}/bookers/booker-payment-change-meetings`,
    requestOptions
  ).then(handleResponse);
}

function getBookerManager(){
    const requestOptions = {
    method: "GET",
    headers: authHeader("application/json"),
  };
  return fetch(
    `${apiUrl}/bookers/get-booker-managers`,
    requestOptions
  ).then(handleResponse);
}

function getBookerPayments(searchFilter) {
  const requestOptions = {
    method: "POST",
    headers: authHeader("application/json"),
    body: JSON.stringify({ searchFilter }),
  };
  return fetch(
    `${apiUrl}/bookers/booker-payments`,
    requestOptions
  ).then(handleResponse);
}

function getTargetsToAssing(bookerId = 0) {
  const requestOptions = {
    method: "GET",
    headers: authHeader("application/json"),
    body: JSON.stringify(),
  };
  return fetch(
    `${apiUrl}/bookers/get-targets-to-assign/${bookerId}`,
    requestOptions
  ).then(handleResponse);
}



function assignTargetOfBooker(bookerId = 0, targetIds = 0) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({targetIds}),
  }
  return fetch(`${apiUrl}/bookers/booker/${bookerId}`, requestOptions)
    .then(handleResponse)
}

function unassignTargetOfBooker(bookerId = 0, targetId = 0) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader('application/json'),
    body: JSON.stringify(),
  }
  return fetch(`${apiUrl}/bookers/booker/${bookerId}/target/${targetId}`, requestOptions)
    .then(handleResponse)
}

function applyNonWorkingAllBookers(day_non_working) {
  const requestOptions = {
    method: "POST",
    headers: authHeader("application/json"),
    body: JSON.stringify({ day_non_working }),
  };
  return fetch(
    `${apiUrl}/bookers/booker-apply-non-working-day`,
    requestOptions
  ).then(handleResponse);
}

function bookerPaymentChangeStatus(payment_id, payment_status_id) {
  const requestOptions = {
    method: "POST",
    headers: authHeader("application/json"),
    body: JSON.stringify({ payment_id, payment_status_id }),
  };
  return fetch(
    `${apiUrl}/bookers/booker-payment-change-status`,
    requestOptions
  ).then(handleResponse);
}

function bookerCreateAccount(user) {
  
  const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user }),
    }

    window.dataLayer = window.dataLayer || []
    dataLayer.push({
      event: 'formSubmission',
      formType: 'create_account',
    })

    return fetch(`${apiUrl}/users/booker-create-account`, requestOptions)
      .then(handleResponse)
      .then((user) => {
        // login successful if there's a jwt token in the response
        if (user.token) {
          // store user details and jwt token in local storage to keep user logged in between page refreshes
          localStorage.setItem("user", JSON.stringify(user));
          // Initialize variables for user filter of priority product and category
          localStorage.setItem("priorityCategoryFilter", JSON.stringify({}));
          localStorage.setItem("priorityProductFilter", JSON.stringify({}));
        }
        return user;
      });
  
}

function getOrderDistribution(){
    const requestOptions = {
    method: "POST",
    headers: authHeader("application/json"),
  };
  return fetch(`${apiUrl}/bookers/get-order-distribution`, requestOptions).then(handleResponse)
}

function removeInteraction(bookerId){
  const requestOptions = {
    method: "POST",
    headers: authHeader("application/json"),
    body: JSON.stringify({ bookerId }),
  };
  return fetch(`${apiUrl}/bookers/remove-interaction`, requestOptions).then(handleResponse)
}

function getBookerDailyReports(bdr_user_id) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ bdr_user_id }),
  }
  return fetch(`${apiUrl}/bookers/get-booker-daily-reports`, requestOptions).then(
    handleResponse,
  )
}



function getBookerPipe(filters) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ filters }),
  }
  return fetch(`${apiUrl}/bookers/get-booker-pipe`, requestOptions).then(
    handleResponse,
  )
}

function getBookerPipeStats(){
  const requestOptions = {
    method: "GET",
    headers: authHeader("application/json"),
  };
  return fetch(`${apiUrl}/bookers/get-booker-pipe-stats`, requestOptions).then(handleResponse)
}

function getBookerRanking(filters) {
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ filters })
  }
  return fetch(`${apiUrl}/bookers/get-booker-ranking`, requestOptions)
    .then( handleResponse,
  )
}

function queueBookerNotification(user_id, template_id){
  const requestOptions = {
    method: 'POST',
    headers: authHeader('application/json'),
    body: JSON.stringify({ user_id, template_id })
  }
  return fetch(`${apiUrl}/bookers/queue-booker-notification`, requestOptions)
    .then( handleResponse,
  )
}

function handleResponse(response) {
  return response.text().then((text) => {
    const data = text && JSON.parse(text);
    if (!response.ok) {
      if (response.status === 401) {
        logout();
      }

      const error = data || response.statusText;
      return Promise.reject(error);
    }

    return data;
  });
}
