import { Client, Databases } from 'appwrite';

const client = new Client();

client
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject('68852420002fa1901672');

const databases = new Databases(client);

export { databases };
