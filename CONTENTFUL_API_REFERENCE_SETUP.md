# Configuración del Content Type "API Reference" en Contentful

Este documento describe cómo crear el Content Type "API Reference" según las especificaciones de `indicaciones.md`.

## Campos del Content Type "API Reference"

### 1. Campo: apiName
- **Tipo**: Short text
- **Required**: Sí
- **Localized**: Sí (ES/EN)
- **Descripción**: Nombre legible de la API ("Online Payments", "Card Present", etc.)
- **Uso**: Para títulos, navegación e índices

### 2. Campo: slug
- **Tipo**: Short text
- **Required**: Sí
- **Unique**: Sí
- **Localized**: No
- **Validación**: Sin espacios, solo caracteres alfanuméricos y guiones
- **Descripción**: Usado en rutas (ej: "online-payments")

### 3. Campo: description
- **Tipo**: Long text
- **Required**: Sí
- **Localized**: Sí (ES/EN)
- **Descripción**: Breve descripción de la API (soporte Markdown)

### 4. Campo: specSourceType
- **Tipo**: List (dropdown)
- **Required**: Sí
- **Opciones**: "url", "upload"
- **Descripción**: Indica el origen de la especificación OpenAPI

### 5. Campo: openapiUrl
- **Tipo**: Short text
- **Required**: Condicional (solo si specSourceType = "url")
- **Validación**: URL válida que apunte a .yaml o .json
- **Descripción**: URL pública de la especificación OpenAPI

### 6. Campo: openapiFile
- **Tipo**: Media (Asset)
- **Required**: Condicional (solo si specSourceType = "upload")
- **Validación**: Archivos .yaml o .json
- **Descripción**: Archivo OpenAPI subido directamente

### 7. Campo: version
- **Tipo**: Short text
- **Required**: No
- **Descripción**: Versión (semver MAJOR.MINOR.PATCH o fecha YYYY-MM-DD)

### 8. Campo: status
- **Tipo**: List (dropdown)
- **Required**: No
- **Opciones**: "draft", "published", "deprecated"
- **Default**: "draft"
- **Descripción**: Estado del ciclo de vida de la API

### 9. Campo: postmanCollectionUrl
- **Tipo**: Short text
- **Required**: No
- **Validación**: URL válida
- **Descripción**: Enlace a la colección de Postman

### 10. Campo: restrictedCountries
- **Tipo**: List (Multiple values)
- **Required**: No
- **Validación**: Códigos ISO de países (mx, co, cl, pe, ec)
- **Descripción**: Países donde NO debe mostrarse la API

### 11. Campo: availableCountries
- **Tipo**: List (Multiple values)
- **Required**: No
- **Validación**: Códigos ISO de países (mx, co, cl, pe, ec)
- **Descripción**: Países donde SÍ debe mostrarse la API

### 12. Campo: relatedArticles
- **Tipo**: Reference (Multiple entries)
- **Required**: No
- **Link to**: Content Type "Article"
- **Descripción**: Artículos relacionados con esta API

## Pasos para crear en Contentful UI

1. **Acceder a Content Model**:
   - Ve a tu espacio de Contentful
   - Navega a "Content model" en el menú lateral

2. **Crear nuevo Content Type**:
   - Haz clic en "Add content type"
   - Nombre: "API Reference"
   - API Identifier: "apiReference"
   - Description: "Especificaciones de APIs con soporte OpenAPI"

3. **Agregar campos en orden**:
   - Crea cada campo según las especificaciones arriba
   - Configura validaciones y opciones según se indica

4. **Configurar validaciones condicionales**:
   - `openapiUrl`: Solo visible si `specSourceType` = "url"
   - `openapiFile`: Solo visible si `specSourceType` = "upload"

5. **Activar localización**:
   - Ve a Settings > Locales
   - Asegúrate de que ES y EN estén habilitados
   - Los campos `apiName` y `description` deben tener localización activada

## Entrada piloto de ejemplo

Después de crear el Content Type, crea una entrada de prueba:

```json
{
  "apiName": {
    "en": "Online Payments",
    "es": "Pagos en línea"
  },
  "slug": "online-payments",
  "description": {
    "en": "Accept online card payments with advanced security features",
    "es": "Acepta pagos con tarjeta en línea con características avanzadas de seguridad"
  },
  "specSourceType": "url",
  "openapiUrl": "https://api-docs.kushkipagos.com/docs/online-payments/card/operations/get-a-card-v-1-deferred",
  "version": "1.0.0",
  "status": "published",
  "availableCountries": ["ec", "pe", "co", "cl", "mx"],
  "restrictedCountries": [],
  "relatedArticles": []
}
```

## Verificación

Después de crear el Content Type y la entrada piloto:

1. Verifica que la entrada sea recuperable via CDA:
```bash
curl "https://cdn.contentful.com/spaces/mmjbm94f6iyd/environments/CP/entries?content_type=apiReference&access_token=TU_TOKEN"
```

2. Confirma que los campos localizados funcionan correctamente

3. Prueba las validaciones condicionales (url vs upload)

## Próximos pasos

Una vez completado este setup:
- La entrada estará disponible para consumo desde Next.js
- Se puede crear un componente `ApiReferenceBlock` para renderizar
- Se puede integrar con Swagger UI o Redoc para mostrar la documentación interactiva
