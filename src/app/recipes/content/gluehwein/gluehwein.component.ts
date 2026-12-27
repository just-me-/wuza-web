import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-gluehwein',
    templateUrl: './gluehwein.component.html',
    imports: [RecipeComponent]
})
export class GluehweinComponent {
  ingredients: string[] = [
    '1l kräftigen Rotwein', '150g Rohrzucker (4 EL und mehr)', '3 Gewürznelken (Nägeli)', '3 Zimtstangen', '1 grosse Orange (Bio)'
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
