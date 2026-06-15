// Definición de los recursos disponibles
export const resources = [
  {
    uri: "design-system://spec/lit3-guidelines",
    name: "Guía de Estilo y Arquitectura LitElement 3",
    description: "Directrices estrictas para la generación de componentes Lit 3, TypeScript y CSS Custom Properties.",
    mimeType: "text/markdown"
  }
];

// Lógica para resolver el contenido de cada recurso
export function handleReadResource(uri) {
  if (uri === "design-system://spec/lit3-guidelines") {
    return {
      contents: [{
        uri: uri,
        mimeType: "text/markdown",
        text: `
# INSTRUCCIONES DE DISEÑO PARA LIT 3
1. Usa TypeScript estricto con decoradores oficiales (@customElement, @property, @state).
2. Encapsula todos los estilos visuales dentro de 'static styles = css\`...\`'. Usa ':host' para el contenedor raíz.
3. Transforma los colores, fuentes y márgenes de Figma en CSS Custom Properties (Variables CSS).
4. Separa las propiedades públicas (@property) de los estados reactivos internos (@state).
## CONTEXTO DEL PROYECTO ACTUAL
- **Archivo Objetivo (fileKey):** DoZPE0cGyFpjKaCcySwX67
- **Nodo de la Pantalla (nodeId):** 1:68

## REGLAS DE PROCESAMIENTO Y ESCALABILIDAD
- Si el contexto o el JSON del diseño es muy grande, procesa primero la cabecera (Header) y el contenedor principal.
- Genera sus componentes de LitElement 3 correspondientes en la ruta 'src/components/' del espacio de trabajo y luego continúa con el resto de la interfaz de manera secuencial.
        `.trim()
      }]
    };
  }
  throw new Error(`Recurso no encontrado: ${uri}`);
}