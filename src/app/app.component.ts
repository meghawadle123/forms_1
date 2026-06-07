import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'forms_1';

  genderArr=['Female','Male','others'];

  courseArr=["javascript","typescript","angular","rxjs","express"]
}
