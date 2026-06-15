import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { 
  CallToolRequestSchema, 
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema 
} from "@modelcontextprotocol/sdk/types.js";

// Importar la lógica separada de habilidades y especificaciones
import { tools, handleCallTool } from "./skills.mjs";
import { resources, handleReadResource } from "./specs.mjs";

// Inicializar el servidor MCP declarando explícitamente ambas capacidades
const server = new Server(
  { name: "figma-lit-modular-agent", version: "1.1.0" },
  { capabilities: { tools: {}, resources: {} } }
);

// ==========================================================================
// 1. REGISTRO DE SPECS (RESOURCES / RECURSOS)
// ==========================================================================

// Expone a la IA la lista de especificaciones y guías disponibles
server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: resources
}));

// Resuelve y retorna el contenido markdown/texto de la especificación solicitada
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  try {
    return handleReadResource(request.params.uri);
  } catch (error) {
    return { 
      content: [{ type: "text", text: `Error en Specs: ${error.message}` }], 
      isError: true 
    };
  }
});

// ==========================================================================
// 2. REGISTRO DE SKILLS (TOOLS / HABILIDADES)
// ==========================================================================

// Expone a la IA las herramientas y comandos ejecutables disponibles con sus valores por defecto
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: tools
}));

// Ejecuta la lógica HTTPS original de la herramienta solicitada pasándole los argumentos
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    return await handleCallTool(request.params.name, request.params.arguments);
  } catch (error) {
    return { 
      content: [{ type: "text", text: `Error en Skills: ${error.message}` }], 
      isError: true 
    };
  }
});

// ==========================================================================
// 3. CONEXIÓN DEL TRANSPORTE STDIO
// ==========================================================================

// Conecta el servidor utilizando la entrada/salida estándar para comunicarse con tu entorno local
const transport = new StdioServerTransport();
await server.connect(transport);