export interface User {
  id: number;
  name: string;
  email: string;
}

export interface UsersState {
  users: User[];
  loading: boolean;
  error: any;
}

export const initialUsersState: UsersState = {
  users: [],
  loading: false,
  error: null
};
