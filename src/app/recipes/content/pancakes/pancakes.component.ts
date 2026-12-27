import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-pancakes',
    templateUrl: './pancakes.component.html',
    imports: [RecipeComponent]
})
export class PancakesComponent {
  ingredients: string[] = [
    '180g Mehl', '1 EL Zucker', '1 TL Backpulver', '¼ TL Salz', '¼ TL Natron',
    '2 Eier', '250ml Milch', '3 EL Öl', 'Butter für die Pfanne', 'Ahornsirup zum Servieren'
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
