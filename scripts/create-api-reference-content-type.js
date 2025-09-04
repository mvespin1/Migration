const contentfulManagement = require('contentful-management');

// Configuración desde variables de entorno
const spaceId = process.env.CONTENTFUL_SPACE_ID;
const environment = process.env.CONTENTFUL_ENVIRONMENT || 'master';
const managementToken = process.env.CONTENTFUL_MANAGEMENT_TOKEN;

if (!spaceId || !managementToken) {
  console.error('❌ Faltan variables de entorno:');
  console.error('   CONTENTFUL_SPACE_ID:', spaceId ? '✓' : '❌');
  console.error('   CONTENTFUL_MANAGEMENT_TOKEN:', managementToken ? '✓' : '❌');
  console.error('\nAgrega las variables faltantes a tu .env.local');
  process.exit(1);
}

const client = contentfulManagement.createClient({
  accessToken: managementToken,
});

const apiReferenceContentType = {
  name: 'API Reference',
  description: 'Especificaciones de APIs con soporte OpenAPI para documentación técnica',
  displayField: 'apiName',
  fields: [
    {
      id: 'apiName',
      name: 'API Name',
      type: 'Symbol',
      localized: true,
      required: true,
      validations: [
        {
          size: { min: 1, max: 100 }
        }
      ]
    },
    {
      id: 'slug',
      name: 'Slug',
      type: 'Symbol',
      localized: false,
      required: true,
      validations: [
        {
          unique: true
        },
        {
          regexp: {
            pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
            flags: null
          }
        },
        {
          size: { min: 1, max: 100 }
        }
      ]
    },
    {
      id: 'description',
      name: 'Description',
      type: 'Text',
      localized: true,
      required: true,
      validations: [
        {
          size: { min: 10, max: 2000 }
        }
      ]
    },
    {
      id: 'specSourceType',
      name: 'Spec Source Type',
      type: 'Symbol',
      localized: false,
      required: true,
      validations: [
        {
          in: ['url', 'upload']
        }
      ]
    },
    {
      id: 'openapiUrl',
      name: 'OpenAPI URL',
      type: 'Symbol',
      localized: false,
      required: false,
      validations: [
        {
          regexp: {
            pattern: '^https?://.+\\.(yaml|yml|json)$',
            flags: 'i'
          }
        }
      ]
    },
    {
      id: 'openapiFile',
      name: 'OpenAPI File',
      type: 'Link',
      localized: false,
      required: false,
      linkType: 'Asset',
      validations: [
        {
          assetFileSize: {
            max: 5242880 // 5MB
          }
        }
      ]
    },
    {
      id: 'version',
      name: 'Version',
      type: 'Symbol',
      localized: false,
      required: false,
      validations: [
        {
          size: { max: 20 }
        }
      ]
    },
    {
      id: 'status',
      name: 'Status',
      type: 'Symbol',
      localized: false,
      required: false,
      defaultValue: {
        'en': 'draft'
      },
      validations: [
        {
          in: ['draft', 'published', 'deprecated']
        }
      ]
    },
    {
      id: 'postmanCollectionUrl',
      name: 'Postman Collection URL',
      type: 'Symbol',
      localized: false,
      required: false,
      validations: [
        {
          regexp: {
            pattern: '^https?://.+',
            flags: null
          }
        }
      ]
    },
    {
      id: 'restrictedCountries',
      name: 'Restricted Countries',
      type: 'Array',
      localized: false,
      required: false,
      items: {
        type: 'Symbol',
        validations: [
          {
            in: ['mx', 'co', 'cl', 'pe', 'ec']
          }
        ]
      }
    },
    {
      id: 'availableCountries',
      name: 'Available Countries',
      type: 'Array',
      localized: false,
      required: false,
      items: {
        type: 'Symbol',
        validations: [
          {
            in: ['mx', 'co', 'cl', 'pe', 'ec']
          }
        ]
      }
    },
    {
      id: 'relatedArticles',
      name: 'Related Articles',
      type: 'Array',
      localized: false,
      required: false,
      items: {
        type: 'Link',
        linkType: 'Entry',
        validations: [
          {
            linkContentType: ['article']
          }
        ]
      }
    }
  ]
};

async function createApiReferenceContentType() {
  try {
    console.log('🚀 Conectando a Contentful...');
    const space = await client.getSpace(spaceId);
    const env = await space.getEnvironment(environment);

    console.log('📝 Creando Content Type "API Reference"...');
    
    // Verificar si ya existe
    try {
      const existingContentType = await env.getContentType('apiReference');
      console.log('⚠️  Content Type "API Reference" ya existe.');
      console.log('   ID:', existingContentType.sys.id);
      console.log('   Última actualización:', existingContentType.sys.updatedAt);
      return;
    } catch (error) {
      // Content Type no existe, continuar con la creación
    }

    const contentType = await env.createContentType(apiReferenceContentType);
    console.log('✅ Content Type creado exitosamente!');
    console.log('   ID:', contentType.sys.id);
    console.log('   Nombre:', contentType.name);

    console.log('📤 Publicando Content Type...');
    await contentType.publish();
    console.log('✅ Content Type publicado!');

    console.log('\n🎉 ¡Listo! El Content Type "API Reference" está disponible en Contentful.');
    console.log('\nPróximos pasos:');
    console.log('1. Ve a tu espacio de Contentful en el navegador');
    console.log('2. Navega a "Content" > "Add entry" > "API Reference"');
    console.log('3. Crea una entrada piloto con los datos de ejemplo del README');
    console.log('\nO ejecuta el script de entrada piloto:');
    console.log('   node scripts/create-api-reference-sample.js');

  } catch (error) {
    console.error('❌ Error al crear el Content Type:', error.message);
    
    if (error.status === 401) {
      console.error('\n💡 Verifica que tu CONTENTFUL_MANAGEMENT_TOKEN sea válido.');
    } else if (error.status === 404) {
      console.error('\n💡 Verifica que el SPACE_ID y ENVIRONMENT sean correctos.');
    }
    
    process.exit(1);
  }
}

// Ejecutar solo si es llamado directamente
if (require.main === module) {
  createApiReferenceContentType();
}

module.exports = { createApiReferenceContentType };
