// Cloudflare Pages Function - Proxy for DoodStream API

export async function onRequest(context) {
    const { request } = context;
    
    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
        return new Response(null, {
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Max-Age': '86400',
            },
        });
    }
    
    // Your DoodStream API Key
    const API_KEY = '479311df279p7jvv1kqtm0';
    const DOODSTREAM_API = 'https://doodapi.com/api';
    
    // Get the action from the URL
    const url = new URL(request.url);
    const action = url.searchParams.get('action') || 'list';
    
    try {
        let apiUrl = '';
        
        if (action === 'list') {
            apiUrl = `${DOODSTREAM_API}/file/list?key=${API_KEY}&page=1&per_page=100`;
        }
        
        console.log(`Fetching: ${apiUrl}`);
        
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        return new Response(JSON.stringify(data), {
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 'public, max-age=300',
            },
        });
        
    } catch (error) {
        return new Response(JSON.stringify({ 
            error: 'Failed to fetch from DoodStream',
            details: error.message 
        }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
            },
        });
    }
}