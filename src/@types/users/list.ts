import type { User } from "./entity";

export interface ListUsers {
  incomplete_results: boolean;
  items: User[];
  total_count: number;
}
