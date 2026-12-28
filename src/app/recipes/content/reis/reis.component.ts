import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-reis',
    templateUrl: './reis.component.html',
    imports: [RecipeComponent]
})
export class ReisComponent {
  ingredients: string[] = [
    '2 Becher Reis', 'Salz', 'Öl (, Mehl, Kartoffeln) für den Boden', 'Optional: Safran'
  ]
  // <h2>Zutaten (für zwei Personen)</h2> TODO

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
