import { enableProdMode, inject, provideZoneChangeDetection } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router'
import { AppComponent } from './app/app.component'
import { MotionPreference } from './app/motion-preference'
import { routes } from './app/app.routes'
import { environment } from './environments/environment'

if (environment.production) {
  enableProdMode()
}

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection(),
    provideRouter(routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition }) => {
          if (inject(MotionPreference).paused) transition.skipTransition()
        }
      })
    )
  ]
}).catch(err => console.error(err))
