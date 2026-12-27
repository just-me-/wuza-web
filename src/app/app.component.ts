import { Component } from '@angular/core'
import { MenuComponent } from './menu/menu.component'
import { RouterOutlet } from '@angular/router'

@Component({
    selector: 'wuza-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [MenuComponent, RouterOutlet]
})
export class AppComponent {
  title = 'wuza-web'
}
