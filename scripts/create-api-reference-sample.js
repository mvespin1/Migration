const contentfulManagement = require('contentful-management');

// Configuración desde variables de entorno
const spaceId = process.env.CONTENTFUL_SPACE_ID;
const environment = process.env.CONTENTFUL_ENVIRONMENT || 'master';
const managementToken = process.env.CONTENTFUL_MANAGEMENT_TOKEN;

if (!spaceId || !managementToken) {
  console.error('❌ Faltan variables de entorno:');
  console.error('   CONTENTFUL_SPACE_ID:', spaceId ? '✓' : '❌');
  console.error('   CONTENTFUL_MANAGEMENT_TOKEN:', managementToken ? '✓' : '❌');
  process.exit(1);
}

const client = contentfulManagement.createClient({
  accessToken: managementToken,
});

const sampleApiReference = {
  fields: {
    apiName: {
      'en': 'Online Payments',
      'es': 'Pagos en línea'
    },
    slug: {
      'en': 'online-payments'
    },
    description: {
      'en': 'Accept online card payments with advanced security features including 3DS authentication, tokenization, and fraud prevention.',
      'es': 'Acepta pagos con tarjeta en línea con características avanzadas de seguridad incluyendo autenticación 3DS, tokenización y prevención de fraude.'
    },
    specSourceType: {
      'en': 'url'
    },
    openapiUrl: {
      'en': 'https://api-docs.kushkipagos.com/docs/online-payments/card/operations/get-a-card-v-1-deferred'
    },
    version: {
      'en': '1.0.0'
    },
    status: {
      'en': 'published'
    },
    postmanCollectionUrl: {
      'en': 'https://www.postman.com/kushki-team/workspace/kushki-public/collection/12345678-abcd-1234-efgh-123456789012'
    },
    availableCountries: {
      'en': ['ec', 'pe', 'co', 'cl', 'mx']
    },
    restrictedCountries: {
      'en': []
    }
  }
};

async function createSampleEntry() {
  try {
    console.log('🚀 Conectando a Contentful...');
    const space = await client.getSpace(spaceId);
    const env = await space.getEnvironment(environment);

    console.log('🔍 Verificando que el Content Type "apiReference" existe...');
    try {
      await env.getContentType('apiReference');
    } catch (error) {
      console.error('❌ Content Type "apiReference" no encontrado.');
      console.error('   Ejecuta primero: node scripts/create-api-reference-content-type.js');
      process.exit(1);
    }

    console.log('📝 Creando entrada piloto "Online Payments"...');
    
    // Verificar si ya existe una entrada con este slug
    try {
      const existingEntries = await env.getEntries({
        content_type: 'apiReference',
        'fields.slug': 'online-payments',
        limit: 1
      });
      
      if (existingEntries.items.length > 0) {
        console.log('⚠️  Ya existe una entrada con slug "online-payments"');
        console.log('   ID:', existingEntries.items[0].sys.id);
        return;
      }
    } catch (error) {
      // Continuar si hay error en la búsqueda
    }

    const entry = await env.createEntry('apiReference', sampleApiReference);
    console.log('✅ Entrada creada exitosamente!');
    console.log('   ID:', entry.sys.id);
    console.log('   Slug:', entry.fields.slug?.en);

    console.log('📤 Publicando entrada...');
    await entry.publish();
    console.log('✅ Entrada publicada!');

    console.log('\n🎉 ¡Listo! La entrada piloto está disponible.');
    console.log('\nPuedes verificar que esté disponible via CDA:');
    console.log(`curl "https://cdn.contentful.com/spaces/${spaceId}/environments/${environment}/entries?content_type=apiReference&access_token=TU_DELIVERY_TOKEN"`);
    
    console.log('\nEn tu aplicación Next.js, podrás consumir esta entrada con:');
    console.log('```javascript');
    console.log('const apiRefs = await contentfulClient.getEntries({');
    console.log('  content_type: "apiReference"');
    console.log('});');
    console.log('```');

  } catch (error) {
    console.error('❌ Error al crear la entrada:', error.message);
    
    if (error.status === 422) {
      console.error('\n💡 Error de validación. Verifica que todos los campos requeridos estén presentes.');
      console.error('Detalles:', JSON.stringify(error.details, null, 2));
    }
    
    process.exit(1);
  }
}

// Ejecutar solo si es llamado directamente
if (require.main === module) {
  createSampleEntry();
}

module.exports = { createSampleEntry };
