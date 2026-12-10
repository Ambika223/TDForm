import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {
  hide = true;
  constructor() {

  }

  ngOnInit(): void {
  }

  @ViewChild('studentForm') studentFormRef !: NgForm

  onSubmit() {
    console.log(this.studentFormRef)
  }

}
