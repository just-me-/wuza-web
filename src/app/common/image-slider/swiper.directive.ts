import { AfterViewInit, Directive, ElementRef, Input, OnChanges, inject } from '@angular/core'
import {SwiperContainer} from 'swiper/element'
import {SwiperOptions} from 'swiper/types'

@Directive({ selector: '[wuzaSwiper]' })
export class SwiperDirective implements AfterViewInit, OnChanges {
  private readonly el = inject<ElementRef<SwiperContainer>>(ElementRef)

  @Input() config?: SwiperOptions

  @Input() paused = false

  ngOnChanges(): void {
    const swiper = this.el.nativeElement.swiper
    if (!swiper || swiper.destroyed) return
    if (this.paused) swiper.autoplay.stop()
    else swiper.autoplay.start()
  }

  ngAfterViewInit(): void {
    Object.assign(this.el.nativeElement, this.config)

    this.el.nativeElement.initialize()
    if (this.paused) this.el.nativeElement.swiper.autoplay.stop()
  }

}
