// src/app/features/admin/users/user-list/user-list.component.ts

import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { UsersService } from 'src/app/core/services/user.service';
import { User } from 'src/app/state/store/user/user.models';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {

  users$!: Observable<User[]>;

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.users$ = this.usersService.getUsers();
  }

  refresh() {
    this.users$ = this.usersService.getUsers();
  }

  promoteToAdmin(user: User) {
    if (!user?.id) return;
    this.usersService.toggleAdmin(user.id);
  }

  deleteUser(user: User) {
    if (!user?.id) return;
    if (confirm(`Delete user ${user.email}?`)) {
      this.usersService.deleteUser(user.id);
    }
  }
}
