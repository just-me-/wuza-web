import { Component, inject } from '@angular/core'
import {RecipesService} from '../recipes.service'
import { RouterLink } from '@angular/router'
import { RecipeImgSrcPipe } from '../recipe-img-src.pipe'

@Component({
    selector: 'wuza-recipe-overview',
    templateUrl: './recipe-overview.component.html',
    styleUrls: ['./recipe-overview.component.scss'],
    imports: [RouterLink, RecipeImgSrcPipe]
})
export class RecipeOverviewComponent {
  readonly entries = [...inject(RecipesService).entries].sort(() => Math.random() - 0.5)
}
