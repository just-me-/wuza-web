import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-kastanien-kuchen',
    templateUrl: './kastanien-kuchen.component.html',
    imports: [RecipeComponent]
})
export class KastanienKuchenComponent {

  ingredients: string[] = [
    '150g Butter',
    '150g Zucker',
    '3 Eier',
    '600g Marroni-Püree',
    '4 EL Kirsch',
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]
}
