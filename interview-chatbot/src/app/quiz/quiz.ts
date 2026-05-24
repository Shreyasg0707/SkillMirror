import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Question } from '../models/question.model';
import jsPDF from 'jspdf';

import { QUIZ_POOL } from '../data/quiz.pool';
import { getRandomItems } from '../utils/random';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
})
export class Quiz implements OnInit {

  questions: Question[] = [];
  currentIndex = 0;

  selectedAnswers: (string | null)[] = [];

  // ✅ TIMER VARIABLES
  timeLeft = 15 * 60; // 15 minutes
  timerInterval: any;

  quizFinished = false;
  showReview = false;

  ngOnInit() {
    // ✅ RANDOM 30 QUESTIONS
    this.questions = getRandomItems(QUIZ_POOL, 30);

    this.selectedAnswers =
      Array.from({ length: this.questions.length }, () => null);

    this.startTimer(); // ✅ START TIMER
  }

  // ✅ TIMER LOGIC
  startTimer() {
    this.timerInterval = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
      } else {
        this.autoSubmit();
      }
    }, 1000);
  }

  autoSubmit() {
    clearInterval(this.timerInterval);
    this.quizFinished = true;
  }

  get selectedOption(): string | null {
    return this.selectedAnswers[this.currentIndex];
  }

  set selectedOption(val: string | null) {
    this.selectedAnswers[this.currentIndex] = val;
  }

  selectOption(option: string) {
    this.selectedOption = option;
  }

  onOptionKey(event: KeyboardEvent, option: string) {
    const key = event.key;
    if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
      event.preventDefault();
      this.selectOption(option);
    }
  }

  nextQuestion() {
    if (this.selectedAnswers[this.currentIndex] == null) return;

    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    } else {
      clearInterval(this.timerInterval); // ✅ STOP TIMER
      this.quizFinished = true;
    }
  }

  score(): number {
    return this.questions.reduce((acc, q, i) => {
      return acc + (this.selectedAnswers[i] === q.answer ? 1 : 0);
    }, 0);
  }

  review() {
    this.showReview = true;
  }

  restart() {
    this.currentIndex = 0;

    // ✅ regenerate new random quiz
    this.questions = getRandomItems(QUIZ_POOL, 30);

    this.selectedAnswers =
      Array.from({ length: this.questions.length }, () => null);

    this.quizFinished = false;
    this.showReview = false;

    // ✅ RESET TIMER
    clearInterval(this.timerInterval);
    this.timeLeft = 15 * 60;
    this.startTimer();
  }

  backFromReview() {
    this.showReview = false;
    this.quizFinished = true;
  }

  downloadPDF() {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text('SkillMirror Quiz Report', 10, 10);

    doc.setFontSize(12);
    doc.text(`Score: ${this.score()} / ${this.questions.length}`, 10, 20);

    let y = 30;

    this.questions.forEach((q, i) => {
      const userAns = this.selectedAnswers[i] ?? 'Not answered';

      doc.text(`Q${i + 1}: ${q.question}`, 10, y);
      y += 8;

      doc.text(`Your Answer: ${userAns}`, 10, y);
      y += 8;

      doc.text(`Correct Answer: ${q.answer}`, 10, y);
      y += 12;

      if (y > 270) {
        doc.addPage();
        y = 10;
      }
    });

    doc.save('Quiz_Report.pdf');
  }
}