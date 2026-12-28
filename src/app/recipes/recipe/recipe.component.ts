import { Component, Input, OnInit, inject } from '@angular/core'
import {ImageSliderImage} from '../../common/image-slider/image-slider-image'
import {RecipesService} from '../recipes.service'
import {Router} from '@angular/router'
import {RecipeImgSrcPipe} from '../recipe-img-src.pipe'
import { ImageSliderComponent } from '../../common/image-slider/image-slider.component'
@Component({
    selector: 'wuza-recipe',
    templateUrl: './recipe.component.html',
    styleUrls: ['./recipe.component.scss'],
    imports: [ImageSliderComponent]
})
export class RecipeComponent implements OnInit {
  private readonly router = inject(Router)
  private readonly srcPipe = inject(RecipeImgSrcPipe)
  private readonly recipesService = inject(RecipesService)

  @Input()
  ingredients: string[] | undefined

  @Input()
  title: string | undefined

  images: ImageSliderImage[] = []

  ngOnInit(): void {
    const link = this.router.url.split('/').pop() as string
    this.images = this.genericImageGenerator(link, this.recipesService.imageCountByLink(link))
  }

  // TODO temp... image must be named (incl alt text) in the content components
  private genericImageGenerator(link: string, imageCount: number): ImageSliderImage[] {
    const images = [this.srcPipe.transform(link)]
    for(let i = 1; i <= imageCount; i++) {
      images.push(this.srcPipe.transform(link, i))
    }
    return images.map((img, _index) => ({
        path: img,
        title: link, // TODO...
        altText: link // TODO...
      }))

  }

}
