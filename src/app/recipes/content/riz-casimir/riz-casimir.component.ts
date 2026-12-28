import { Component } from '@angular/core'
import { RecipeComponent } from '../../recipe/recipe.component'

@Component({
    selector: 'wuza-riz-casimir',
    templateUrl: './riz-casimir.component.html',
    imports: [RecipeComponent]
})
export class RizCasimirComponent {
  ingredients: string[] = [
    'Poulet', '2 EL Curry', '1-2 EL Mehl', '3dl Bouillon', '1,5dl Rahm',
    'Dose Fruchtsalat', 'Beliebig weitere Früchte (Bananen, Mango)', 'Evt. etwas Maisstärke'
  ]

  images = [
    {img: 'riz_casimir_main', alt: 'Riz Casimir'},
    {img: 'riz_casimir_step1', alt: 'Früchte einkochen', title: 'Früchte hinzugeben'},
  ]

}
