class User {
  id: number;
  name: string;
  family: string;
  age: number;
  constructor(i: number, n: string, f: string, a: number) {
    this.id = i;
    this.name = n;
    this.family = f;
    this.age = a;
  }
}
export default User;
