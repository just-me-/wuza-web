import { Routes } from '@angular/router'
import {HomeComponent} from './home/home.component'
import {NotFoundComponent} from './not-found/not-found.component'
import {ImpressumComponent} from './impressum/impressum.component'

export const routes: Routes = [
  {
    path: '', component: HomeComponent
  },
  {
    path: 'home',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'rezepte',
    loadChildren: () => import('./recipes/recipes.routes').then(m => m.routes)
  },
  {
    path: 'projekte',
    loadChildren: () => import('./projects/projects.routes').then(m => m.routes)
  },
  { path: 'impressum', component: ImpressumComponent},
  { path: '**', pathMatch: 'full', component: NotFoundComponent}
]
