import { authHeader } from '@/_helpers';
export const openaiService = {
    getSentiment,
    getAnswer,
    getPrompts,
    getCallPrompt,
    getFormation
};

const apiUrl = process.env.VUE_APP_ROOT_API;


function getSentiment(email_id,explanation) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({email_id,explanation})
    };
    return fetch(`${apiUrl}/openai/get-sentiment`, requestOptions).then(handleResponse);
}

function getFormation(website) {
    const requestOptions = {
      method: 'POST',
      headers: authHeader('application/json'),
      body: JSON.stringify({ website }),
    }
    return fetch(`${apiUrl}/openai/get-formation`, requestOptions).then(
      handleResponse,
    )
  }

function getCallPrompt(params) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify(params)
    };
    return fetch(`${apiUrl}/openai/callAnswers`, requestOptions).then(handleResponse);
}

function getAnswer(email_response_id) {
    const requestOptions = {
        method: 'GET',
        headers: authHeader('application/json')
    };
    const url = `${apiUrl}/openai/answers/${email_response_id}`;
    return fetch(url, requestOptions).then(handleResponse);

}

function getPrompts(email_response_id) {
    const requestOptions = {
        method: 'GET',
        headers: authHeader('application/json')
    };
    const url = `${apiUrl}/openai/prompts/${email_response_id}`;
    return fetch(url, requestOptions).then(handleResponse);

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
