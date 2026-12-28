import { Component } from '@angular/core'
import {ImageSliderImage} from '../../../common/image-slider/image-slider-image'
import { ImageSliderComponent } from '../../../common/image-slider/image-slider.component'

@Component({
    selector: 'wuza-event',
    templateUrl: './event.component.html',
    imports: [ImageSliderComponent]
})
export class EventComponent {

  images: ImageSliderImage[] = [
    {path: '/assets/img/projects/event_card.gif', title: 'Einladungskarte', altText: 'Card'},
    {path: '/assets/img/projects/event_bday.gif', title: 'BDay Programm', altText: 'BDay'},
    {path: '/assets/img/projects/event_xmas.gif', title: 'X-mas mit Schneefall', altText: 'X-mas'},
  ]

}
