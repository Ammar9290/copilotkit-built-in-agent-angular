import { Routes } from '@angular/router';
import { HeadlessChatComponent } from './features/custom-look-and-feel/headless-chat.component';

// HARNESS: the Headless UI demo route, moved here from frontend/ (see app.config.ts).
export const routes: Routes = [
  { path: 'custom-look-and-feel/headless-ui/demo', component: HeadlessChatComponent },
  { path: '**', redirectTo: 'custom-look-and-feel/headless-ui/demo' },
];
