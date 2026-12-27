import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-french-toast',
    templateUrl: './french-toast.component.html',
    imports: [RecipeComponent]
})
export class FrenchToastComponent {
  ingredients: string[] = [
    'Toast- oder Weissbrot', 'Eier', 'Etwas Milch', 'Butter zum Anbraten'
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
