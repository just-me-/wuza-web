import { AfterViewInit, Directive, ElementRef, Input, inject } from '@angular/core'
import {SwiperContainer} from 'swiper/element'
import {SwiperOptions} from 'swiper/types'

@Directive({ selector: '[wuzaSwiper]' })
export class SwiperDirective implements AfterViewInit {
  private readonly el = inject<ElementRef<SwiperContainer>>(ElementRef)

  @Input() config?: SwiperOptions

  ngAfterViewInit(): void {
    Object.assign(this.el.nativeElement, this.config)

    this.el.nativeElement.initialize()
  }

}
