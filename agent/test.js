import https from 'https';
import fs from 'fs';

const TOKEN = "COMPLETA_CON_TU_TOKEN_LOCALMENTE"; 
const fileKey = "DoZPE0cGyFpjKaCcySwX67";
const nodeId = "1:68";

console.log("Probando conexión limpia con la API de Figma...");

// Construimos las opciones con el host limpio y exacto
const options = {
  hostname: 'api.figma.com',
  port: 443,
  path: `/v1/files/${fileKey}/nodes?ids=${nodeId}`,
  method: 'GET',
  headers: {
    'X-Figma-Token': TOKEN,
    'User-Agent': 'NodeJS-MCP-Agent'
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  
  res.on('end', () => {
    if (res.statusCode === 200) {
      const json = JSON.parse(data);
      // Guardamos el JSON real directamente en tu carpeta agent
      fs.writeFileSync('agent/figma-node.json', JSON.stringify(json, null, 2));
      console.log("\n=================================");
      console.log("¡ÉXITO! Archivo figma-node.json guardado en tu carpeta agent.");
      console.log("=================================\n");
    } else {
      console.log(`\n[!] Figma respondió con código: ${res.statusCode}`);
      console.log(data);
    }
  });
});

req.on('error', (err) => {
  console.error("\n[!] Error de red en el sistema operativo:");
  console.error(err.message);
});

req.end();
