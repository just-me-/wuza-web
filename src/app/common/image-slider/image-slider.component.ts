import {CUSTOM_ELEMENTS_SCHEMA, Component, inject, Input} from '@angular/core'
import {ImageSliderImage} from './image-slider-image'
import { MotionPreference } from '../../motion-preference'
import {SwiperOptions} from 'swiper/types'
import { SwiperDirective } from './swiper.directive'
import { register } from 'swiper/element/bundle'

register()

@Component({
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    selector: 'wuza-image-slider',
    templateUrl: './image-slider.component.html',
    styleUrls: ['./image-slider.component.scss'],
    imports: [SwiperDirective]
})
export class ImageSliderComponent {

  readonly motion = inject(MotionPreference)

  @Input() images?: ImageSliderImage[]

  swiperConfig: SwiperOptions = {
    initialSlide: 0,
    speed: 500,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false
    },
    pagination: {
      type: 'bullets',
      clickable: true
    },
    navigation: true,
    a11y: {
      prevSlideMessage: 'Vorheriges Bild',
      nextSlideMessage: 'Nächstes Bild',
      paginationBulletMessage: 'Bild {{index}} anzeigen'
    }
  }
}
