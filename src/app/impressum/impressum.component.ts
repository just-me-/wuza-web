import { Component } from '@angular/core'
import { BubblesDirective } from '../common/directives/bubbles.directive'
import { SlideIntoDirective } from '../common/directives/slide-into.directive'

@Component({
    selector: 'wuza-impressum',
    templateUrl: './impressum.component.html',
    imports: [BubblesDirective, SlideIntoDirective]
})
export class ImpressumComponent {

}
