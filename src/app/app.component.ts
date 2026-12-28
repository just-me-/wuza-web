import { ViewportScroller } from '@angular/common'
import { afterNextRender, Component, ElementRef, inject, Injector } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet, Scroll } from '@angular/router'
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
  ready = false
  overview = false
  back?: { url: string; label: string; fragment?: string }
  private readonly motion = inject(MotionPreference)
  private readonly host = inject(ElementRef<HTMLElement>)

  constructor() {
    const router = inject(Router)
    inject(ViewportScroller).setOffset([0, 30])
    const injector = inject(Injector)
    router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      // The restored pixel position can point to a different recipe after shuffling.
      if (event instanceof Scroll && event.position && this.overview) {
        queueMicrotask(() => {
          this.host.nativeElement.querySelector('main a:focus')?.scrollIntoView({ block: 'nearest' })
        })
      }
      if (!(event instanceof NavigationEnd)) return
      const previous = this.back
      const url = router.parseUrl(event.urlAfterRedirects)
      const moveFocus = this.ready || url.fragment
      this.ready = true
      this.menuOpen = false
      const [section, slug] = url.root.children['primary']?.segments ?? []
      this.page = section?.path ?? ''
      this.overview = !slug && ['projekte', 'rezepte'].includes(this.page)
      let card = this.overview ? url.fragment ?? undefined : undefined
      if (this.overview && router.currentNavigation()?.trigger === 'popstate' && previous?.url === '/' + this.page) {
        card = previous.fragment
      }
      if (moveFocus) {
        afterNextRender(() => {
          const root = this.host.nativeElement
          const main = root.querySelector('main')
          const link = card && root.ownerDocument.getElementById(card)
          const target = link && main?.contains(link) ? link : main
          target?.focus({ preventScroll: true })
        }, { injector })
      }
      this.back = undefined
      if (slug && this.page === 'projekte') {
        this.back = { url: '/projekte', label: 'Alle Projekte', fragment: slug.path }
      } else if (slug && this.page === 'rezepte') {
        this.back = { url: '/rezepte', label: 'Alle Rezepte', fragment: slug.path }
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
