const body = require('../user').body;

async function mainGet(): Promise<void> {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json().catch((error: any) => {
        console.error('Error fetching data:', error);
    });
    console.log(data);
}

async function mainPost(): Promise<void> {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'User-Agent': 'undici-stream-example',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    });
    const data = await response.json().catch((error: any) => {
        console.error('Error posting data:', error);
    });
    console.log(data);
}



module.exports = { mainGet, mainPost };