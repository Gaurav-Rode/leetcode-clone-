const axios = require('axios');


//.............make sure to add judge0 api key to the env file ..........

const lang = {
    "c++": 54,
    "java": 62,
    "javascript": 63
}
const language_id = (language) => {
    return lang[language];
}

const waiting =async (timer) => {
    // await setTimeout(() => {      
    // }, timer)

    await new Promise((resolve) => {
        setTimeout(resolve, timer);
    })
}

const submit_batch = async (submissions) => {

    //submit submission batch and make api calls to the judge0 and get the tokens from it
    //sample code

    const options = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'https://Judge0-CE.proxy-production.allthingsdev.co/submissions/batch',
        params: { base64_encoded: false },
        headers: {
            'x-apihub-key': 'pr2p9cw9sTj11dbzCyL8X4lYRyxkrQfwmXIYshz8IwG0N1TNSh',
            'x-apihub-host': 'Judge0-CE.allthingsdev.co',
            'x-apihub-endpoint': '402b857c-1126-4450-bfd8-22e1f2cbff2f',
            'Content-Type': 'application/json'
        },
        data: { submissions }
    };

    try {
        const response = await axios.request(options);
        return response.data;
    } catch (error) {
        console.log("Error: " + error);
    }
}

const submit_token = async (result_token) => {

    const options = {
        method: 'get',
        maxBodyLength: Infinity,
        url: 'https://Judge0-CE.proxy-production.allthingsdev.co/submissions/batch',
        params: {
            tokens: result_token.join(","),
            base64_encoded: false,
            fields: ''
        },
        headers: {
            'x-apihub-key': 'pr2p9cw9sTj11dbzCyL8X4lYRyxkrQfwmXIYshz8IwG0N1TNSh',
            'x-apihub-host': 'Judge0-CE.allthingsdev.co',
            'x-apihub-endpoint': 'e42f2a26-5b02-472a-80c9-61c4bdae32ec'
        }
    };

    async function getBatchResults() {
        try {
            const response = await axios.request(options);
            return response.data;
        } catch (error) {
            console.log("Error: " + error);
            throw error;
        }
    }

    let attempt =0;
    const max_attempt =10;

    while (attempt < max_attempt) {

        attempt++;

        const result = await getBatchResults();
        if (!result || !result.submissions) {
            throw new Error("Invalid API response");
        }
        const test_sub = result.submissions;

        const is_result_ok = test_sub.every((r) => r.status?.id > 2);

        if (is_result_ok) {
            return test_sub;
        }
        await waiting(1000);
    }

    throw new Error("Max attempts reached");

}

module.exports = { language_id, submit_batch, submit_token };





