import { AuthInterceptor } from './app/core/interceptors/auth.interceptor';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import ptBr from '@angular/common/locales/pt';
import { registerLocaleData } from '@angular/common';
import { LOCALE_ID } from '@angular/core';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';
registerLocaleData(ptBr, 'pt-BR');

const env = environment;

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptors([AuthInterceptor])),
    provideRouter(routes),
    provideFirebaseApp(() =>
      initializeApp({
        projectId: env.firebase.projectId,
        appId: env.firebase.appId,
        storageBucket: env.firebase.storageBucket,
        apiKey: env.firebase.apiKey,
        authDomain: env.firebase.authDomain,
        messagingSenderId: env.firebase.messagingSenderId,
        measurementId: env.firebase.measurementId,
      }),
    ),
    provideAuth(() => getAuth()),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
  ],
}).catch((err) => console.error(err));
