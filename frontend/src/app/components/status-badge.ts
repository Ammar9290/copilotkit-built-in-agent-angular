/**
 * Route status pill. Its own file because the sidebar (in the app shell) uses
 * it: importing it from ui.ts would pull ui.ts's generated source map into the
 * initial bundle.
 */
import { Component, computed, input } from '@angular/core';

import { STATUS_LABEL, type RouteStatus } from '../lib/nav-config';

@Component({
  selector: 'ui-status-badge',
  template: `
    <span
      class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
      [class]="classes()"
      >{{ label() }}</span
    >
  `,
})
export class StatusBadge {
  readonly status = input.required<RouteStatus>();

  protected readonly label = computed(() => STATUS_LABEL[this.status()]);
  protected readonly classes = computed(() => {
    switch (this.status()) {
      case 'working':
        return 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200';
      case 'partial':
        return 'bg-amber-50 text-amber-900 ring-1 ring-amber-200';
      case 'reference':
        return 'bg-slate-100 text-slate-700 ring-1 ring-slate-300';
      case 'broken':
        return 'bg-rose-50 text-rose-800 ring-1 ring-rose-200';
      default:
        return 'bg-slate-50 text-slate-600 ring-1 ring-slate-200';
    }
  });
}
