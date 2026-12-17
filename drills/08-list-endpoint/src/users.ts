export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member";
  /** ISO 8601 */
  createdAt: string;
  active: boolean;
}
