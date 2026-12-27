import { Component, inject } from '@angular/core'
import {RecipesService} from '../recipes.service'
import { BubblesDirective } from '../../common/directives/bubbles.directive'
import { RouterLink } from '@angular/router'
import { RecipeImgSrcPipe } from '../recipe-img-src.pipe'

@Component({
    selector: 'wuza-recipe-overview',
    templateUrl: './recipe-overview.component.html',
    styleUrls: ['./recipe-overview.component.scss'],
    imports: [BubblesDirective, RouterLink, RecipeImgSrcPipe]
})
export class RecipeOverviewComponent {
  private readonly recipesService = inject(RecipesService)

  entries: any[] = []

  constructor() {
    this.entries = this.shuffle(this.recipesService.entries)
  }

  private shuffle(array: any[]): any[] {
    return [...array].sort(() => Math.random() - 0.5)
  }
}
