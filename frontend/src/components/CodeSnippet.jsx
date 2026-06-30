import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

function CodeSnippet({ url, method = 'GET', headers = {}, body = null }) {
  const { isDark } = useTheme();
  const [language, setLanguage] = useState('curl');

  const generateSnippet = () => {
    const hasApiKey = headers['Authorization'] || headers['X-API-Key'];
    const apiKeyValue = headers['Authorization']?.replace('Bearer ', '') || headers['X-API-Key'] || 'YOUR_API_KEY';

    switch (language) {
      case 'curl':
        let curl = `curl -X ${method} "${url}"`;
        if (hasApiKey) {
          curl += ` \\\n  -H "Authorization: Bearer ${apiKeyValue}"`;
        }
        if (body) {
          curl += ` \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(body)}'`;
        }
        return curl;

      case 'javascript':
        return `// Using fetch API
const response = await fetch('${url}', {
  method: '${method}',
  headers: {
    'Content-Type': 'application/json',${hasApiKey ? `\n    'Authorization': 'Bearer ${apiKeyValue}',` : ''}
  },${body ? `\n  body: JSON.stringify(${JSON.stringify(body, null, 2)}),` : ''}
});

const data = await response.json();
console.log(data);`;

      case 'axios':
        return `// Using axios
import axios from 'axios';

const response = await axios({
  method: '${method.toLowerCase()}',
  url: '${url}',
  headers: {${hasApiKey ? `\n    'Authorization': 'Bearer ${apiKeyValue}',` : ''}
  },${body ? `\n  data: ${JSON.stringify(body, null, 2)},` : ''}
});

console.log(response.data);`;

      case 'python':
        return `# Using requests library
import requests

url = '${url}'
headers = {${hasApiKey ? `\n    'Authorization': 'Bearer ${apiKeyValue}',` : ''}
}
${body ? `data = ${JSON.stringify(body, null, 2)}\n` : ''}
response = requests.${method.toLowerCase()}(url, headers=headers${body ? ', json=data' : ''})

print(response.json())`;

      case 'node':
        return `// Using Node.js https module
const https = require('https');

const options = {
  hostname: '${new URL(url).hostname}',
  path: '${new URL(url).pathname}',
  method: '${method}',
  headers: {
    'Content-Type': 'application/json',${hasApiKey ? `\n    'Authorization': 'Bearer ${apiKeyValue}',` : ''}
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => console.log(JSON.parse(data)));
});

${body ? `req.write(JSON.stringify(${JSON.stringify(body)}));` : ''}
req.end();`;

      case 'php':
        return `<?php
// Using cURL
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => '${url}',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => '${method}',
  CURLOPT_HTTPHEADER => [
    'Content-Type: application/json',${hasApiKey ? `\n    'Authorization: Bearer ${apiKeyValue}',` : ''}
  ],${body ? `\n  CURLOPT_POSTFIELDS => json_encode(${JSON.stringify(body)}),` : ''}
]);

$response = curl_exec($curl);
curl_close($curl);

echo $response;
?>`;

      default:
        return '// Select a language';
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateSnippet());
    toast.success('Code copied to clipboard!');
  };

  return (
    <div className="code-snippet-container">
      <div className="code-snippet-header">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="language-select"
        >
          <option value="curl">cURL</option>
          <option value="javascript">JavaScript (Fetch)</option>
          <option value="axios">JavaScript (Axios)</option>
          <option value="node">Node.js</option>
          <option value="python">Python</option>
          <option value="php">PHP</option>
        </select>
        <button className="copy-btn" onClick={copyToClipboard}>
          📋 Copy
        </button>
      </div>
      <SyntaxHighlighter
        language={language === 'curl' ? 'bash' : language === 'axios' ? 'javascript' : language}
        style={isDark ? vscDarkPlus : vs}
        customStyle={{
          margin: 0,
          borderRadius: '0 0 8px 8px',
          fontSize: '0.85rem'
        }}
      >
        {generateSnippet()}
      </SyntaxHighlighter>
    </div>
  );
}

export default CodeSnippet;
