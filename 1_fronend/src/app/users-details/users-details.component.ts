import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-users-details',
  imports: [],
  templateUrl: './users-details.component.html',
  styleUrl: './users-details.component.scss'
})
export class UsersDetailsComponent {

  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');

  ngOnInit() {
    console.log(this.id);
  }

}
