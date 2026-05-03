const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../.netlify/state/scripts');

// Ensure directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

exports.handler = async (event, context) => {
  // CORS headers
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { id, name, code } = JSON.parse(event.body);

    if (!id || !name || !code) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing fields' }),
      };
    }

    const script = {
      id,
      name,
      code,
      uploadedAt: new Date().toISOString(),
    };

    // Save to file (using Netlify build cache)
    const filePath = path.join(DATA_DIR, `${id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(script, null, 2));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(script),
    };
  } catch (error) {
    console.error('Upload error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Upload failed' }),
    };
  }
};
