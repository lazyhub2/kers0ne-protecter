const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../.netlify/state/scripts');

exports.handler = async (event, context) => {
  const { id } = event.queryStringParameters || {};

  if (!id) {
    return {
      statusCode: 400,
      body: 'Missing script id',
    };
  }

  try {
    const filePath = path.join(DATA_DIR, `${id}.json`);

    if (!fs.existsSync(filePath)) {
      return {
        statusCode: 404,
        body: 'Script not found',
      };
    }

    const scriptData = fs.readFileSync(filePath, 'utf-8');
    const script = JSON.parse(scriptData);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      },
      body: script.code,
    };
  } catch (error) {
    console.error('Error fetching script:', error);
    return {
      statusCode: 500,
      body: 'Error fetching script',
    };
  }
};
