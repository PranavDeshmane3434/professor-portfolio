import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CHUNK_SIZE = 1000;
const OVERLAP = 200;

export async function loadPDFs() {
  const knowledge = [];
  
  // Teaching PDFs
  const teachingDir = path.join(__dirname, '..', '..', 'frontend', 'public', 'teaching');
  const teachingFiles = await getPdfFiles(teachingDir);
  for (const file of teachingFiles) {
    const chunks = await extractChunks(file);
    knowledge.push(...chunks);
  }
  
  // Papers
  const papersDir = path.join(__dirname, '..', '..', 'frontend', 'public', 'papers');
  const paperFiles = await getPdfFiles(papersDir);
  for (const file of paperFiles) {
    const chunks = await extractChunks(file);
    knowledge.push(...chunks);
  }
  
  console.log(`✅ Loaded ${knowledge.length} chunks from ${teachingFiles.length + paperFiles.length} PDFs`);
  return knowledge;
}

async function getPdfFiles(dir) {
  try {
    const topFiles = await fs.readdir(dir, { withFileTypes: true });
    const pdfFiles = [];
    
    for (const file of topFiles) {
      if (file.isFile() && file.name.endsWith('.pdf')) {
        pdfFiles.push(path.join(dir, file.name));
      } else if (file.isDirectory()) {
        const subDir = path.join(dir, file.name);
        const subFiles = await fs.readdir(subDir, { withFileTypes: true });
        for (const subFile of subFiles) {
          if (subFile.isFile() && subFile.name.endsWith('.pdf')) {
            pdfFiles.push(path.join(subDir, subFile.name));
          }
        }
      }
    }
    
    console.log(`📄 Found ${pdfFiles.length} PDFs in ${dir}`);
    return pdfFiles;
  } catch (e) {
    console.log(`⚠️ No PDFs in ${dir}: ${e.message}`);
    return [];
  }
}

async function extractChunks(filePath) {
  try {
    const dataBuffer = await fs.readFile(filePath);
    const data = await pdf(dataBuffer);
    const text = data.text;
    
    const chunks = [];
    for (let i = 0; i < text.length; i += CHUNK_SIZE - OVERLAP) {
      const chunk = text.slice(i, i + CHUNK_SIZE);
      if (chunk.trim().length > 50) {
        chunks.push({
          text: chunk.trim(),
          source: path.relative(path.join(__dirname, '..', '..'), filePath),
          page: Math.floor(i / CHUNK_SIZE) + 1
        });
      }
    }
    
    console.log(`📖 ${path.basename(filePath)} → ${chunks.length} chunks`);
    return chunks;
  } catch (e) {
    console.error(`❌ Failed ${path.basename(filePath)}: ${e.message}`);
    return [];
  }
}

