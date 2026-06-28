const fs = require('fs');
let content = fs.readFileSync('C:/Users/rocha/.gemini/antigravity-ide/brain/c4c33708-1224-48ff-849d-99d31451376a/scratch/sql_schema.txt', 'utf8');

// If it starts and ends with double quotes, remove them
if (content.startsWith('"') && content.endsWith('"')) {
  content = content.slice(1, -1);
}

// Replace literal '\\n' with actual newline
const clean = content.replace(/\\n/g, '\n').replace(/\\"/g, '"');
fs.writeFileSync('C:/Users/rocha/.gemini/antigravity-ide/brain/c4c33708-1224-48ff-849d-99d31451376a/scratch/sql_schema_clean.md', clean);
console.log('Formatted and saved!');
