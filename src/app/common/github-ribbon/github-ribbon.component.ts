import {Component, Input} from '@angular/core'

@Component({
    selector: 'wuza-github-ribbon',
    templateUrl: './github-ribbon.component.html',
    styleUrl: './github-ribbon.component.scss'
})
export class GithubRibbonComponent {

  @Input() link?: string
}
