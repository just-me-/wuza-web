import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-ofen-poulet',
    templateUrl: './ofen-poulet.component.html',
    imports: [RecipeComponent]
})
export class OfenPouletComponent {
  ingredients: string[] = [
    'Die Zutaten für die Marinade folgen später.',
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
