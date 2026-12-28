import { Routes } from '@angular/router'
import {HomeComponent} from './home/home.component'
import {NotFoundComponent} from './not-found/not-found.component'
import {ImpressumComponent} from './impressum/impressum.component'

export const routes: Routes = [
  {
    path: '', title: 'Marcel Hess – Produktmanagement und Softwareentwicklung | WUZA', component: HomeComponent
  },
  {
    path: 'home',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'rezepte', title: 'Rezepte | WUZA',
    loadChildren: () => import('./recipes/recipes.routes').then(m => m.routes)
  },
  {
    path: 'projekte',
    loadChildren: () => import('./projects/projects.routes').then(m => m.routes)
  },
  { path: 'impressum', title: 'Kontakt und Impressum | WUZA', component: ImpressumComponent},
  { path: '**', title: '404 | WUZA', pathMatch: 'full', component: NotFoundComponent}
]
