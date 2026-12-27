import { Component, inject } from '@angular/core'
import {ProjectsService} from './projects.service'
import { GithubRibbonComponent } from '../common/github-ribbon/github-ribbon.component'
import { BubblesDirective } from '../common/directives/bubbles.directive'
import { NgClass } from '@angular/common'
import { RouterLink } from '@angular/router'
import { SlideIntoDirective } from '../common/directives/slide-into.directive'

@Component({
    selector: 'wuza-projects',
    templateUrl: './projects.component.html',
    imports: [GithubRibbonComponent, BubblesDirective, NgClass, RouterLink, SlideIntoDirective]
})
export class ProjectsComponent {
  private readonly projectsService = inject(ProjectsService)

  get projects() {
    return this.projectsService.projects
  }

}
