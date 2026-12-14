import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { stripeCheckoutPlugin } from './server/stripe-checkout';
import { emailPlugin } from './server/email';
import { printfulPlugin } from './server/printful';
import { aiAuthPlugin } from './server/ai-auth';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  // Make secrets available ONLY to Node/Vite server middleware (never inlined into client bundle)
  process.env.GEMINI_API_KEY = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
  process.env.ADMIN_USERNAME = env.ADMIN_USERNAME || process.env.ADMIN_USERNAME || 'admin';
  process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || '';
  process.env.CLIENT_USERNAME = env.CLIENT_USERNAME || process.env.CLIENT_USERNAME || 'client';
  process.env.CLIENT_PASSWORD = env.CLIENT_PASSWORD || process.env.CLIENT_PASSWORD || '';
  process.env.STRIPE_API_SECRET_KEY = env.STRIPE_API_SECRET_KEY || process.env.STRIPE_API_SECRET_KEY || '';
  process.env.SMTP_HOST = env.SMTP_HOST || process.env.SMTP_HOST || '';
  process.env.SMTP_PORT = env.SMTP_PORT || process.env.SMTP_PORT || '587';
  process.env.SMTP_USER = env.SMTP_USER || process.env.SMTP_USER || '';
  process.env.SMTP_PASSWORD = env.SMTP_PASSWORD || process.env.SMTP_PASSWORD || '';
  process.env.PRINTFUL_API_KEY = env.PRINTFUL_API_KEY || process.env.PRINTFUL_API_KEY || '';

  // Public-only client identifiers (publishable key & store ID)
  const stripePublishableKey = env.STRIPE_PUBLISHABLE_KEY || process.env.STRIPE_PUBLISHABLE_KEY || '';

  return {
    server: {
      port: 3000,
      host: '127.0.0.1'
    },
    plugins: [
      react(),
      aiAuthPlugin(),
      stripeCheckoutPlugin(),
      emailPlugin(),
      printfulPlugin()
    ],
    define: {
      'process.env.PRINTFUL_STORE_ID': JSON.stringify('17464534'),
      'process.env.STRIPE_PUBLISHABLE_KEY': JSON.stringify(stripePublishableKey)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
