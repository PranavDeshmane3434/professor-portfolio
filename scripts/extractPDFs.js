const fs = require('fs-extra');
const path = require('path');
const pdf = require('pdf-parse');

const PDF_DIRS = ['public/papers', 'public/teaching'];
const OUTPUT = '../backend/data/knowledge.json';

async function extractPDFs() {
  const knowledge = [];
  
  for (const dir of PDF_DIRS) {
    const files = await fs.readdir(dir);
    for (const file of files.filter(f => f.endsWith('.pdf'))) {
      const filePath = path.join(dir, file);
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdf(dataBuffer);
      
      knowledge.push({
        title: path.basename(file, '.pdf'),
        source: `/public/${path.relative('.', filePath)}`,
        content: data.text.substring(0, 5000), // first 5k chars
        file: file,
        type: 'paper' || 'teaching'
      });
    }
  }
  
  await fs.writeJson(OUTPUT, knowledge, { spaces: 2 });
  console.log(`Extracted ${knowledge.length} PDFs → ${OUTPUT}`);
}

extractPDFs().catch(console.error);

