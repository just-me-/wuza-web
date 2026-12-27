import { Component } from '@angular/core'
import { GithubRibbonComponent } from '../../../common/github-ribbon/github-ribbon.component'
import { SlideIntoDirective } from '../../../common/directives/slide-into.directive'

@Component({
    selector: 'wuza-teso-map',
    templateUrl: './teso-map.component.html',
    styles: [],
    imports: [GithubRibbonComponent, SlideIntoDirective]
})
export class TesoMapComponent {

}
