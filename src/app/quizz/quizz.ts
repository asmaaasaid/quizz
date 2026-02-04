import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-quizz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quizz.html',
  styleUrl: './quizz.css',
})
export class Quizz {
  questions = [
    {
    question: 'JavaScript is a programming language?',
    answer: true
  },
  {
    question: 'HTML is used for styling?',
    answer: false
  },
  {
    question: 'Angular is a framework?',
    answer: true
  },
  {
    question: 'CSS is a backend language?',
    answer: false
  }
  ];

  currentQuestionIndex = 0;
  score = 0;
  showResult = false;

  checkAnswer (userAnswer: boolean){
    if(userAnswer === this.questions[this.currentQuestionIndex].answer){
      this.score++;
      console.log(this.score);
      
    }

    this.currentQuestionIndex++;
    console.log(this.currentQuestionIndex);
    
    if(this.currentQuestionIndex === this.questions.length){
      this.showResult = true
    }
  }

  restartQuizz(){
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.showResult = false;
  }

  
}
