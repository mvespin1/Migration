import { createClient } from 'contentful';

const usePreview = process.env.CONTENTFUL_USE_PREVIEW === 'true';
const host = usePreview ? 'preview.contentful.com' : 'cdn.contentful.com';

const deliveryToken = process.env.CONTENTFUL_DELIVERY_TOKEN || process.env.CONTENTFUL_ACCESS_TOKEN;
const previewToken = process.env.CONTENTFUL_PREVIEW_TOKEN;
const accessToken = usePreview ? previewToken : deliveryToken;

const space = process.env.CONTENTFUL_SPACE_ID;
const environment = process.env.CONTENTFUL_ENVIRONMENT || 'master';

if (!space) {
  throw new Error('Falta CONTENTFUL_SPACE_ID');
}

if (!accessToken) {
  throw new Error('Falta token de Contentful: define CONTENTFUL_DELIVERY_TOKEN o CONTENTFUL_PREVIEW_TOKEN (o CONTENTFUL_ACCESS_TOKEN como respaldo)');
}

export const contentfulClient = createClient({
  space,
  accessToken,
  host,
  environment,
});

export async function getNavigation() {
  try {
    const entries = await contentfulClient.getEntries({
      content_type: 'navigation',
      include: 3,
      limit: 1,
    });
    console.log('Navigation entries found:', entries.items.length);
    return entries.items[0];
  } catch (error) {
    console.error('Error fetching navigation:', error);
    console.error('Environment:', environment);
    console.error('Space ID:', space);
    return null;
  }
}

export async function getCategories() {
  try {
    const entries = await contentfulClient.getEntries({
      content_type: 'category',
      include: 2,
    });
    return entries.items;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default contentfulClient;
