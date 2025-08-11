import { authHeader } from '@/_helpers';

export const linksService = {
    createComment,
    createEvent,
    copyEvent
};

const apiUrl = process.env.VUE_APP_ROOT_API;

function createComment(linkId, comment) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({ comment })
    };
    return fetch(`${apiUrl}/links/${linkId}/comments`, requestOptions).then(handleResponse);
}

function createEvent(linkId, eventId, remark, eventDate, business_contact_id = 0) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({ eventId, remark, eventDate, business_contact_id })
    };
    return fetch(`${apiUrl}/links/${linkId}/events`, requestOptions).then(handleResponse);
}

function copyEvent( link_id, params) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({ link_id, params })
    };
    return fetch(`${apiUrl}/links/copy`, requestOptions).then(handleResponse);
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