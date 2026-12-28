import { Component, inject } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NgTemplateOutlet } from '@angular/common'
import { ProjectsService } from './projects.service'

@Component({
  selector: 'wuza-projects',
  templateUrl: './projects.component.html',
  imports: [RouterLink, NgTemplateOutlet]
})
export class ProjectsComponent {
  readonly projects = inject(ProjectsService).projects
}
