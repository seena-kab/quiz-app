import { Routes } from '@angular/router';
import { IntroComponent } from './components/intro/intro.component';
import { QuestionsComponent } from './components/questions/questions.component';
import { FinalReviewComponent } from './components/final-review/final-review.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/intro',
    pathMatch: 'full'
  },
  {
    path: 'intro',
    component: IntroComponent
  },
  {
    path: 'quiz',
    component: QuestionsComponent
  },
  {
    path: 'results',
    component: FinalReviewComponent
  },
  {
    path: '**',
    redirectTo: '/intro'
  }
];
