const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../.netlify/state/scripts');

// Ensure directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

exports.handler = async (event, context) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  try {
    const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'));

    const scripts = files
      .map(file => {
        try {
          return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8'));
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(scripts),
    };
  } catch (error) {
    console.error('Error listing scripts:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to fetch scripts' }),
    };
  }
};
