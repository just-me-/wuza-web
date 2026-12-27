import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-tee',
    templateUrl: './tee.component.html',
    imports: [RecipeComponent]
})
export class TeeComponent {
  ingredients: string[] = [
    '100g Earl Grey', '100g Darjeeling', '50g Kardamom'
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
