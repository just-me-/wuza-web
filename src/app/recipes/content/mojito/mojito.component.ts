import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-mojito',
    templateUrl: './mojito.component.html',
    imports: [RecipeComponent]
})
export class MojitoComponent {
  ingredients: string[] = [
    '4 TL Rohrzucker', '2 Limetten', 'Frische Minze', 'Weisser Rum', 'Mineralwasser mit Kohlensäure',
    'Eis zum kühlen und servieren', 'Optional: Pfefferminzsirup'
  ]
  // todo Zutaten für einen Liter

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
