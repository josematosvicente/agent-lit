import https from 'https';

// Definición de las herramientas disponibles
export const tools = [
  {
    name: "obtener_diseno_figma",
    description: "Conecta a la API de Figma en línea y descarga el árbol de nodos de diseño en JSON.",
    inputSchema: {
      type: "object",
      properties: {
        fileKey: { type: "string", description: "El ID de la URL del archivo de Figma" },
        nodeId: { type: "string", description: "El ID del componente o capa específica" }
      },
      required: ["fileKey", "nodeId"]
    }
  }
];

// Lógica de ejecución de las herramientas
export function handleCallTool(name, args) {
  if (name === "obtener_diseno_figma") {
    const token = process.env.FIGMA_ACCESS_TOKEN;
    if (!token) {
      return Promise.resolve({ 
        content: [{ type: "text", text: "Error: No se configuró el FIGMA_ACCESS_TOKEN." }], 
        isError: true 
      });
    }

    const apiNodeId = args.nodeId.replace('-', ':');

    return new Promise((resolve) => {
      const options = {
        hostname: 'api.figma.com',
        port: 443,
        path: `/v1/files/${args.fileKey}/nodes?ids=${apiNodeId}`,
        method: 'GET',
        headers: {
          'X-Figma-Token': token,
          'User-Agent': 'NodeJS-MCP-Agent'
        }
      };

      const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
          if (res.statusCode === 200) {
            try {
              const json = JSON.parse(data);
              if (!json.nodes) {
                resolve({ content: [{ type: "text", text: "Error: La respuesta no contiene 'nodes'." }], isError: true });
                return;
              }
              const nodeData = json.nodes[apiNodeId] || json.nodes[args.nodeId] || json.nodes[args.nodeId.replace(':', '-')];
              if (!nodeData || !nodeData.document) {
                resolve({ content: [{ type: "text", text: `Error: Nodo no encontrado.` }], isError: true });
                return;
              }
              resolve({ content: [{ type: "text", text: JSON.stringify(nodeData.document) }] });
            } catch (e) {
              resolve({ content: [{ type: "text", text: `Error al parsear JSON: ${e.message}` }], isError: true });
            }
          } else {
            resolve({ content: [{ type: "text", text: `Figma respondió con error HTTP: ${res.statusCode}` }], isError: true });
          }
        });
      });

      req.on('error', (err) => {
        resolve({ content: [{ type: "text", text: `Error de red: ${err.message}` }], isError: true });
      });

      req.end();
    });
  }
  
  throw new Error(`Herramienta no encontrada: ${name}`);
}