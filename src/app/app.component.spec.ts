import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { AppComponent } from './app.component'

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])]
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
