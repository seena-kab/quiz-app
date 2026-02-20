import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from '@angular/router';
import { QuizService } from "../../services/quiz.service";

@Component({
    selector: 'app-intro',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './intro.component.html',
    styleUrl: './intro.component.css'
  })
  export class IntroComponent implements OnInit {
    totalQuestions = 0;

    constructor(private router: Router, private quizService: QuizService) {}

    ngOnInit(): void {
      this.totalQuestions = this.quizService.getTotalQuestions();
    }

    startQuiz(): void {
        this.quizService.startQuiz();
        this.router.navigate(['/quiz']);
    }
  }