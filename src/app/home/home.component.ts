import { Component, inject } from '@angular/core'
import { RouterLink } from '@angular/router'

import { MotionPreference } from '../motion-preference'

@Component({
  selector: 'wuza-home',
  templateUrl: './home.component.html',
  imports: [RouterLink]
})
export class HomeComponent {
  bioOpen = false
  secguardOpen = false
  taxviewerOpen = false
  mindstepsOpen = false
  private readonly motion = inject(MotionPreference)

  get paused() {
    return this.motion.paused
  }

  burst(event: MouseEvent) {
    if (this.paused) return
    const flower = event.currentTarget as HTMLButtonElement
    flower.replaceChildren()
    const compact = flower.clientWidth < 340
    const count = compact ? 8 : 14
    const x = event.detail ? event.offsetX : flower.clientWidth / 2
    const y = event.detail ? event.offsetY : flower.clientHeight / 2
    for (let i = 0; i < count; i++) {
      const bubble = document.createElement('span')
      const angle = i * 360 / count
      const radius = (0.13 + Math.random() * 0.18) * flower.clientWidth
      bubble.style.cssText = `position:absolute;pointer-events:none;left:${x}px;top:${y}px;border-radius:85% 15%;width:16px;height:10px;background:var(--paint)`
      flower.append(bubble)
      const animation = bubble.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: `rotate(${angle}deg) translateX(${radius}px) scale(.1)`, opacity: 0 }
      ], { duration: 1000, easing: 'ease-out' })
      animation.onfinish = () => bubble.remove()
    }
  }
}
