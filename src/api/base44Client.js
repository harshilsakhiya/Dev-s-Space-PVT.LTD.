import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { appId, token } = appParams;

//Create a client with authentication required
export const base44 = createClient({
  appId,
  token,
  functionsVersion: 'prod',
  serverUrl: 'https://api.base44.com',
  requiresAuth: false,
  appBaseUrl: 'https://my-to-do-list-81bfaad7.base44.app'
});
