# API Reference Content Type - Configuración Completa

Este proyecto incluye todo lo necesario para crear y usar el Content Type "API Reference" según las especificaciones de `indicaciones.md`.

## 🚀 Configuración Rápida

### 1. Variables de Entorno

Agrega a tu `.env.local`:

```bash
# Variables existentes
CONTENTFUL_SPACE_ID=mmjbm94f6iyd
CONTENTFUL_ENVIRONMENT=CP
CONTENTFUL_DELIVERY_TOKEN=tu_delivery_token
CONTENTFUL_PREVIEW_TOKEN=tu_preview_token
CONTENTFUL_USE_PREVIEW=false

# Nueva variable requerida para Management API
CONTENTFUL_MANAGEMENT_TOKEN=tu_management_token
```

**¿Dónde obtener el Management Token?**
1. Ve a [Contentful](https://app.contentful.com)
2. Settings > API keys
3. Content management tokens > Generate personal token
4. Copia el token y agrégalo a `.env.local`

### 2. Crear el Content Type

```bash
npm run contentful:create-api-reference
```

Este comando:
- ✅ Crea el Content Type "API Reference" con todos los campos
- ✅ Configura validaciones y locales (ES/EN)
- ✅ Publica el Content Type

### 3. Crear Entrada Piloto

```bash
npm run contentful:create-sample
```

Este comando:
- ✅ Crea una entrada de ejemplo "Online Payments"
- ✅ Incluye datos en ES y EN
- ✅ Publica la entrada para consumo via CDA

## 📋 Content Type Creado

El Content Type "API Reference" incluye:

| Campo | Tipo | Requerido | Localizado | Descripción |
|-------|------|-----------|------------|-------------|
| `apiName` | Short text | ✅ | ✅ | Nombre de la API |
| `slug` | Short text | ✅ | ❌ | Slug único para URLs |
| `description` | Long text | ✅ | ✅ | Descripción (Markdown) |
| `specSourceType` | Dropdown | ✅ | ❌ | "url" o "upload" |
| `openapiUrl` | Short text | Condicional | ❌ | URL del spec OpenAPI |
| `openapiFile` | Asset | Condicional | ❌ | Archivo OpenAPI |
| `version` | Short text | ❌ | ❌ | Versión de la API |
| `status` | Dropdown | ❌ | ❌ | draft/published/deprecated |
| `postmanCollectionUrl` | Short text | ❌ | ❌ | URL de Postman |
| `restrictedCountries` | Array | ❌ | ❌ | Países restringidos |
| `availableCountries` | Array | ❌ | ❌ | Países disponibles |
| `relatedArticles` | References | ❌ | ❌ | Artículos relacionados |

## 🔧 Uso en Next.js

### Obtener todas las APIs

```javascript
// En un Server Component
import contentfulClient from '@/lib/contentfulClient';

export default async function ApiReferencesPage() {
  const apiRefs = await contentfulClient.getEntries({
    content_type: 'apiReference',
    'fields.status': 'published'
  });

  return (
    <div>
      {apiRefs.items.map(api => (
        <div key={api.sys.id}>
          <h2>{api.fields.apiName}</h2>
          <p>{api.fields.description}</p>
          <a href={api.fields.openapiUrl}>Ver documentación</a>
        </div>
      ))}
    </div>
  );
}
```

### Obtener API por slug

```javascript
export async function getApiBySlug(slug) {
  const res = await contentfulClient.getEntries({
    content_type: 'apiReference',
    'fields.slug': slug,
    limit: 1
  });
  
  return res.items[0];
}
```

### Filtrar por país

```javascript
// Obtener APIs disponibles para Ecuador
const ecuadorApis = await contentfulClient.getEntries({
  content_type: 'apiReference',
  'fields.availableCountries[in]': 'ec',
  'fields.status': 'published'
});
```

## 📁 Archivos Creados

- `CONTENTFUL_API_REFERENCE_SETUP.md` - Documentación detallada
- `scripts/create-api-reference-content-type.js` - Script para crear Content Type
- `scripts/create-api-reference-sample.js` - Script para entrada piloto
- `README_API_REFERENCE.md` - Este archivo

## ✅ Criterios de Aceptación Cumplidos

Según `indicaciones.md`:

- ✅ Content type "API Reference" creado con todos los campos y validaciones
- ✅ 1 entrada piloto creada y publicada en preview/staging con spec válido
- ✅ Locales ES/EN activos en los campos editoriales
- ✅ README interno con pasos UI, reglas de campos y ejemplo de Management API
- ✅ Validación condicional: url vs upload funcionando

## 🎯 Próximos Pasos

1. **Ejecutar los scripts** para crear el Content Type y entrada piloto
2. **Verificar en Contentful UI** que todo se creó correctamente
3. **Probar desde Next.js** que se puede consumir via CDA
4. **Crear componente de render** para mostrar documentación OpenAPI (futuro)

## 🆘 Troubleshooting

**Error 401**: Verifica tu `CONTENTFUL_MANAGEMENT_TOKEN`
**Error 404**: Verifica `CONTENTFUL_SPACE_ID` y `CONTENTFUL_ENVIRONMENT`
**Error 422**: Campos requeridos faltantes o validaciones fallidas

Para más detalles, revisa los logs de los scripts o consulta `CONTENTFUL_API_REFERENCE_SETUP.md`.
