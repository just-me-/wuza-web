import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-pasta',
    templateUrl: './pasta.component.html',
    imports: [RecipeComponent]
})
export class PastaComponent {
  ingredients: string[] = [
    'Poulet', 'Glas Kapern', '500g Kirschtomaten', '1 EL Oregano', 'Teigwaren', 'Etwas Olivenöl'
  ]

  images = [
    {img: 'xx', alt: 'xx'},
  ]

}
