import {ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient, withFetch, withInterceptors} from '@angular/common/http';
import {tokenInterceptor} from './interceptors/token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    //Un provide es la forma en la que inyectamos nuestras dependencias
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true}),
    provideHttpClient(
      withInterceptors([tokenInterceptor]),
      withFetch() //Agregado para usar la API de fetch, resolviendo la advertencia NG02801
    ),
    provideRouter(routes)
  ]
};
