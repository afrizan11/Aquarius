// Cloudflare Workers - Gemini API Proxy
// Deploy ke: https://dash.cloudflare.com -> Workers & Pages -> Create Service

export default {
  async fetch(request, env) {
    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Only allow POST to /v1beta/models/.../generateContent
    const url = new URL(request.url);
    const targetPath = url.pathname.replace('/proxy', '');
    
    // Construct Gemini API URL
    const geminiUrl = `https://generativelanguage.googleapis.com${targetPath}${url.search}`;

    // Forward the request
    const modifiedRequest = new Request(geminiUrl, {
      method: request.method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: request.body,
    });

    try {
      const response = await fetch(modifiedRequest);
      const modifiedResponse = new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      });
      
      return modifiedResponse;
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      });
    }
  },
};
