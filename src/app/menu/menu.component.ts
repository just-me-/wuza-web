import {Component, inject, signal} from '@angular/core'
import {takeUntilDestroyed} from '@angular/core/rxjs-interop'
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router'
import {wuzaIcons} from '../common/icon/icons'
import { IconComponent } from '../common/icon/icon.component'

@Component({
    selector: 'wuza-menu',
    templateUrl: './menu.component.html',
    imports: [RouterLink, RouterLinkActive, IconComponent]
})
export class MenuComponent {
  readonly isBurgerNavCollapsed = signal(true)

  menuEntries: {name: string; path: string; icon: wuzaIcons}[] = [
    { name: 'Home', path: 'home', icon: 'home'},
    { name: 'Rezepte', path: 'rezepte', icon: 'restaurant'},

    // { name: 'Zitate', path: 'quotes', icon: 'bookmark'},
    { name: 'Projekte', path: 'projekte', icon: 'book'},
    // { name: 'Kontakt', path: 'contact', icon: 'face'},
    { name: 'Impressum', path: 'impressum', icon: 'impressum'},
  ]

  constructor() {
    inject(Router).events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isBurgerNavCollapsed.set(true)
      }
    })
  }

  toggleMenu() {
    this.isBurgerNavCollapsed.update(collapsed => !collapsed)
  }
}
