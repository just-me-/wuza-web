import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-tomaten-poulet',
    templateUrl: './tomaten-poulet.component.html',
    imports: [RecipeComponent]
})
export class TomatenPouletComponent {
  ingredients: string[] = [
    'Oliven- oder Rappsöl', 'Poulet', 'Tomatenmark', '1-2 Zwiebeln',
    '1-2 Tomaten (Zitronensaft als Alternative)', 'Grossmutters Gewürzmischung'
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
