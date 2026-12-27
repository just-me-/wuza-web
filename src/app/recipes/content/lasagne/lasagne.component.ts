import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-lasagne',
    templateUrl: './lasagne.component.html',
    imports: [RecipeComponent]
})
export class LasagneComponent {
  ingredients: string[] = [
    '2 EL Mehl', '2 EL Butter', '1l Milch', '2 Zwiebeln',
    '3 Knoblauchzehen', '300g - 400g Käsemischung', 'Lasagneblätter'
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
