import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { RouterTestingHarness } from '@angular/router/testing'
import { projects } from './projects'
import { routes } from './projects.routes'

describe('Project timeline', () => {
  it('shows every project in order and links only to existing details', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: 'projekte', children: routes }])] })
    const harness = await RouterTestingHarness.create('/projekte')
    const items = harness.routeNativeElement!.querySelectorAll('li')
    expect(items.length).toBe(projects.length)
    projects.forEach((project, i) => {
      const item = items[i]
      expect(item.querySelector('h2')?.textContent).toBe(project.title)
      expect(item.querySelector('a')?.getAttribute('href')).toBe(
        project.template ? '/projekte/' + project.link : undefined
      )
    })
    for (const project of projects.filter(p => p.link)) {
      await harness.navigateByUrl('/projekte/' + project.link)
      expect(harness.routeNativeElement?.querySelector('h1')).withContext(project.title).toBeTruthy()
    }
  })
})
