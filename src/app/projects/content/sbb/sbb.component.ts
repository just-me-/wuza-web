import { Component } from '@angular/core'
import { SlideIntoDirective } from '../../../common/directives/slide-into.directive'

@Component({
    selector: 'wuza-sbb',
    templateUrl: './sbb.component.html',
    styles: [
        `img {
      max-height: 300px;
      width: auto;
      margin-left: auto;
      margin-right: auto;
      display: block;
    }`
    ],
    imports: [SlideIntoDirective]
})
export class SbbComponent {

}
