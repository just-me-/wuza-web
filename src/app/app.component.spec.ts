import { TestBed } from '@angular/core/testing'
import { routes } from './app.routes'
import { provideRouter, Router } from '@angular/router'
import { AppComponent } from './app.component'

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)]
    }).compileComponents()
  })

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent)
    const app = fixture.componentInstance
    expect(app).toBeTruthy()
  })

  it(`should have as title 'wuza-web'`, () => {
    const fixture = TestBed.createComponent(AppComponent)
    const app = fixture.componentInstance
    expect(app.title).toEqual('wuza-web')
  })

  function setup() {
    const fixture = TestBed.createComponent(AppComponent)
    fixture.detectChanges()
    const root: HTMLElement = fixture.nativeElement
    return { fixture, root }
  }

  it('skips the header and focuses the main content', () => {
    const { root } = setup()
    root.querySelector<HTMLAnchorElement>('.skip')!.click()
    expect(document.activeElement).toBe(root.querySelector('main'))
  })

  for (const section of ['projekte', 'rezepte']) {
    it('restores the selected card in ' + section, async () => {
      const { fixture, root } = setup()
      const router = TestBed.inject(Router)
      async function navigate(url: string) {
        await router.navigateByUrl(url)
        fixture.detectChanges()
      }
      await navigate('/' + section)
      const card = root.querySelector<HTMLAnchorElement>('main a')!
      const path = card.pathname
      card.focus()
      await navigate(path)
      expect(document.activeElement).toBe(root.querySelector('main'))
      await navigate(root.querySelector('.return')!.getAttribute('href')!)
      expect(document.activeElement?.getAttribute('href')).toBe(path)
    })
  }

  it('closes navigation on Escape', () => {
    const { fixture, root } = setup()
    const burger = root.querySelector<HTMLButtonElement>('.burger')!
    burger.click()
    fixture.detectChanges()
    expect(burger.getAttribute('aria-expanded')).toBe('true')
    root.querySelector('nav a')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    fixture.detectChanges()
    expect(burger.getAttribute('aria-expanded')).toBe('false')
  })

  it('links to the masked contact information without a mailto link', () => {
    const { root } = setup()
    expect(root.querySelector('a[href^="mailto:"]')).toBeNull()
    expect(root.querySelector('nav a[href="/impressum"]')).toBeTruthy()
  })

})
