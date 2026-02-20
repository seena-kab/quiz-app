import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz.service';
import { interval, Subscription } from 'rxjs';
import { Question } from '../../models/questions.interface';

@Component({
    selector: 'app-questions',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './questions.component.html',
    styleUrl: './questions.component.css'
  })
  export class QuestionsComponent implements OnInit, OnDestroy {
    currentQuestion: Question | null = null;
    selectedAnswer: number | null = null;
    showFeedback = false;
    isCorrect = false;
    timeRemaining = 60; // 1 minute timer
    timerSubscription?: Subscription;
    answerSubmitted = false;

    constructor(public quizService: QuizService, private router: Router) {}

    ngOnInit(): void {
      // Get the current question from the service
      this.currentQuestion = this.quizService.getCurrentQuestion();
      
      // If no question, redirect to intro
      if (!this.currentQuestion) {
        this.router.navigate(['/intro']);
        return;
      }

      // Start the timer
      this.startTimer();
    }

    ngOnDestroy(): void {
      // Clean up timer subscription
      this.stopTimer();
    }

    startTimer(): void {
      // Reset timer
      this.timeRemaining = 60;
      
      // Stop any existing timer first
      this.stopTimer();
      
      // Start new timer
      this.timerSubscription = interval(1000).subscribe(() => {
        this.timeRemaining--;
        
        if (this.timeRemaining <= 0 && !this.answerSubmitted) {
          this.handleTimeout();
        }
      });
    }

    stopTimer(): void {
      if (this.timerSubscription) {
        this.timerSubscription.unsubscribe();
        this.timerSubscription = undefined;
      }
    }

    selectAnswer(index: number): void {
      // Don't allow selection if answer already submitted
      if (this.answerSubmitted) {
        return;
      }
      this.selectedAnswer = index;
    }

    submitAnswer(): void {
      // Don't submit if no answer selected or already submitted
      if (this.selectedAnswer === null || this.answerSubmitted) {
        return;
      }

      // Stop the timer
      this.stopTimer();

      // Mark as submitted
      this.answerSubmitted = true;

      // Submit answer to service and get result
      this.isCorrect = this.quizService.submitAnswer(this.selectedAnswer);
      
      // Show feedback
      this.showFeedback = true;

      // Don't auto-advance - wait for Next button click
    }

    handleTimeout(): void {
      // Don't handle timeout if answer already submitted
      if (this.answerSubmitted) {
        return;
      }

      // Stop the timer
      this.stopTimer();

      // Mark as submitted so user can't select answer
      this.answerSubmitted = true;

      // Handle timeout in service (decrements score, marks as null)
      // This only marks the answer and decrements score, doesn't advance
      this.quizService.handleTimeout();

      // Show timeout feedback
      this.showFeedback = true;
      this.isCorrect = false;
    }

    advanceToNext(): void {
      // Check if this is the last question
      if (this.quizService.isLastQuestion()) {
        // Mark quiz as completed before showing results
        this.quizService.completeQuiz();
        // Navigate to results page
        this.router.navigate(['/results']);
      } else {
        // Move to next question
        this.quizService.nextQuestion();
        
        // Reset state for next question
        this.currentQuestion = this.quizService.getCurrentQuestion();
        this.selectedAnswer = null;
        this.showFeedback = false;
        this.answerSubmitted = false;
        this.timeRemaining = 60;
        
        // Start timer for next question
        this.startTimer();
      }
    }

    formatTime(seconds: number): string {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    getAnswerClass(optionIndex: number): string {
      // Before feedback is shown
      if (!this.showFeedback) {
        return this.selectedAnswer === optionIndex
          ? 'selected' // You can style this class
          : '';
      }

      // After feedback is shown
      if (!this.currentQuestion) {
        return '';
      }

      const isSelected = optionIndex === this.selectedAnswer;
      const isCorrectAnswer = optionIndex === this.currentQuestion.correctAnswer;

      if (isCorrectAnswer) {
        return 'correct'; // Green styling
      } else if (isSelected && !isCorrectAnswer) {
        return 'incorrect'; // Red styling
      }

      return '';
    }

    goToNext(): void {
      this.advanceToNext();
    }

    isLastQuestion(): boolean {
      return this.quizService.isLastQuestion();
    }
}
