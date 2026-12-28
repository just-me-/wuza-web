import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { RouterTestingHarness } from '@angular/router/testing'
import { routes } from './recipes.routes'
import { RecipesService } from './recipes.service'

describe('Recipe navigation', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'rezepte', children: routes }])]
    })
  })

  it('keeps every recipe in the shuffled overview', async () => {
    const harness = await RouterTestingHarness.create('/rezepte')
    const links = harness.routeNativeElement!.querySelectorAll('.recipes a')
    const paths = Array.from(links, link => link.getAttribute('href'))
    const expected = new RecipesService().entries.map(entry => '/rezepte/' + entry.link)
    expect(paths.sort()).toEqual(expected.sort())
  })

  it('renders ingredients, steps and the matching gallery on every detail route', async () => {
    const harness = await RouterTestingHarness.create()
    for (const entry of new RecipesService().entries) {
      await harness.navigateByUrl('/rezepte/' + entry.link)
      expect(document.title).toBe(entry.name + ' | WUZA')
      const page = harness.routeNativeElement!
      expect(page.querySelector('h1')?.textContent).withContext(entry.name).toBeTruthy()
      expect(page.querySelector('input[type="checkbox"]')).withContext(entry.name).toBeTruthy()
      expect(page.querySelector('.steps li')).withContext(entry.name).toBeTruthy()
      expect(page.querySelectorAll('swiper-slide').length).withContext(entry.name).toBe(entry.imageCount + 1)
    }
  })
})
