import { Component, Input } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
 question = 'რა არის საქართველოს დედაქალაქი?';
  studentAnswer = '';

  receiveAnswer(ans: string) {
    this.studentAnswer = ans; 
  }



}
