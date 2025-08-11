import { authHeader } from '@/_helpers';
export const apolloService = {
   businessContactEnrich
};

const apiUrl = process.env.VUE_APP_ROOT_API;


function businessContactEnrich(business_contact_id) {
    const requestOptions = {
        method: 'POST',
        headers: authHeader('application/json'),
        body: JSON.stringify({ business_contact_id })
    };
    return fetch(`${apiUrl}/apollo/business-contact-enrich`, requestOptions).then(handleResponse);
}


