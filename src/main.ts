import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { App } from './app/app';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    provideHttpClient(withFetch()), // HttpClient disponível no app inteiro
    ...(appConfig.providers || [])
  ],
}).catch((err) => console.error(err));
