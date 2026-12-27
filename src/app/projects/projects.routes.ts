import { Routes } from '@angular/router'
import { projectRoutes } from './projects'
import { ProjectsComponent } from './projects.component'
import { ProjectsService } from './projects.service'

const children: Routes = projectRoutes().flatMap(({ link, template }) =>
  link && template ? [{ path: link, component: template }] : []
)
children.push({ path: '', pathMatch: 'full', component: ProjectsComponent })

export const routes: Routes = [{ path: '', providers: [ProjectsService], children }]
