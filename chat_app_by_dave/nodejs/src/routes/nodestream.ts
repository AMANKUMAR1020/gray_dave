const {Writable} = require('node:stream'); 
const {stream} = require('undici');

async function fetchGithubRepoReadme(owner: string, repo: string): Promise<void> {
    const url = `https://api.github.com/repos/${owner}/${repo}/readme`;

    await stream(url, {
        method: 'GET',
        headers: {
            'User-Agent': 'undici-stream-example',
            'Accept': 'application/vnd.github.v3.raw',
        },
    },
    () => {
        let buffer = '';
        return new Writable({
            write(chunk: any, encoding: any, callback: any) {
                buffer += chunk.toString();
                callback();
            },
            final(callback: any) {
                try{
                    const json = JSON.parse(buffer);
                    console.log(json);
                }catch(error){
                    console.error('Error parsing JSON:', error);
                }
                console.log('Finished receiving data.');
                console.log(buffer);
                callback();
            }
        });
    }).catch((error: any) => {
        console.error('Error fetching README:', error)
    });
}

module.exports = { fetchGithubRepoReadme };