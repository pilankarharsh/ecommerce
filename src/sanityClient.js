import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

// Create a client instance
const client = createClient({
  projectId: '6e0fl6d2',  // replace with your project ID
  dataset: 'production',  // replace with your dataset name
  useCdn: true,  // `false` if you want to ensure fresh data
  apiVersion: '2023-08-20',  // use the latest API version
});

// Create an image URL builder instance
const builder = imageUrlBuilder(client);

// Function to generate image URLs
export function urlFor(source) {
  return builder.image(source);
}

// Export the Sanity client as the default export
export default client;