import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { HomeComponent } from './home.component'
import { MotionPreference } from '../motion-preference'

describe('HomeComponent', () => {
  function setup() {
    TestBed.configureTestingModule({ imports: [HomeComponent], providers: [provideRouter([])] })
    TestBed.inject(MotionPreference).paused = false
    const fixture = TestBed.createComponent(HomeComponent)
    fixture.detectChanges()
    const root: HTMLElement = fixture.nativeElement
    return { fixture, root }
  }

  it('keeps collapsed panels out of the tab order', () => {
    const { fixture, root } = setup()
    for (const button of root.querySelectorAll<HTMLButtonElement>('.project, .more')) {
      const panel = root.querySelector<HTMLElement>('#' + button.getAttribute('aria-controls'))!
      for (const expanded of [false, true, false]) {
        expect(panel.inert).toBe(!expanded)
        expect(button.getAttribute('aria-expanded')).toBe(String(expanded))
        button.click()
        fixture.detectChanges()
      }
    }
  })

  it('stops the petals when paused', () => {
    const { fixture, root } = setup()
    const flower = root.querySelector<HTMLButtonElement>('.bloom')!
    flower.click()
    expect(flower.childElementCount).toBeGreaterThan(0)
    TestBed.inject(MotionPreference).paused = true
    fixture.detectChanges()
    expect(flower.disabled).toBeTrue()
    expect(TestBed.inject(MotionPreference).paused).toBeTrue()
  })
})
