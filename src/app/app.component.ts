import { Component, ElementRef, inject } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router'
import { MotionPreference } from './motion-preference'

@Component({
  selector: 'wuza-root',
  templateUrl: './app.component.html',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  host: { '[class.still]': 'paused' }
})
export class AppComponent {
  title = 'wuza-web'
  menuOpen = false
  page = ''
  overview = false
  back?: { url: string; label: string; fragment?: string }
  private readonly motion = inject(MotionPreference)
  private readonly host = inject(ElementRef<HTMLElement>)

  constructor() {
    const router = inject(Router)
    router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return
      this.menuOpen = false
      const [section, slug] = router.parseUrl(event.urlAfterRedirects).root.children['primary']?.segments ?? []
      this.page = section?.path ?? ''
      this.overview = !slug && ['projekte', 'rezepte'].includes(this.page)
      this.back = undefined
      if (slug && this.page === 'projekte') {
        this.back = { url: '/projekte', label: 'Alle Projekte', fragment: slug.path }
      } else if (slug && this.page === 'rezepte') {
        this.back = { url: '/rezepte', label: 'Alle Rezepte' }
      }
    })
  }

  get paused() {
    return this.motion.paused
  }

  toggleMotion() {
    this.motion.paused = !this.paused
    this.host.nativeElement.querySelector('.bloom')?.replaceChildren()
  }

  closeMenu(button: HTMLButtonElement) {
    if (this.menuOpen) {
      this.menuOpen = false
      button.focus()
    }
  }

}
