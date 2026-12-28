import { Injectable } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class MotionPreference {
  private readonly reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  private override?: boolean

  get paused() {
    return this.override ?? this.reduced.matches
  }

  set paused(value: boolean) {
    this.override = value
  }
}
