import {
    ApplicationConfig,
    ErrorHandler,
    mergeApplicationConfig,
} from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

class PrerenderDebugErrorHandler implements ErrorHandler {
    handleError(error: unknown): void {
        console.error('[PRERENDER ERROR]', error);
        throw error;
    }
}

const serverConfig: ApplicationConfig = {
    providers: [
        provideServerRendering(withRoutes(serverRoutes)),
        { provide: ErrorHandler, useClass: PrerenderDebugErrorHandler },
    ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);