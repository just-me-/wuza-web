import { Routes } from '@angular/router'
import { projectRoutes } from './projects'
import { ProjectsComponent } from './projects.component'
import { ProjectsService } from './projects.service'

const children: Routes = projectRoutes().flatMap(({ link, template, title }) =>
  link && template ? [{ path: link, component: template, title: title + " | WUZA" }] : []
)
children.push({ path: '', pathMatch: 'full', component: ProjectsComponent, title: "Projekte | WUZA" })

export const routes: Routes = [{ path: '', providers: [ProjectsService], children }]
