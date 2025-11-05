import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

console.log('Initializing LoriTalk Frontend...');

bootstrapApplication(App, appConfig)
  .then(() => {
    console.log('Application started successfully');
  })
  .catch((err) => {
    console.error('Error starting application:', err);
  });
