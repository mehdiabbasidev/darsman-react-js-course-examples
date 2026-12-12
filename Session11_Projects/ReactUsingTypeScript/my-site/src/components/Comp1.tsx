import React, { useState } from "react";

// State in React by TypeScript
const Comp1 = () => {

  // class User {
  //   id: number;
  //   name: string;
  //   family: string;
  //   age: number;
  //   constructor(i: number, n: string, f: string, a: number) {
  //     this.id = i;
  //     this.name = n;
  //     this.family = f;
  //     this.age = a;
  //   }
  // }
  // const [user, setUser] = useState<User>(new User(1, "ALi", "Rezaie", 23));

  ///////////////////////////////////////////////////////////////////////////////////////////////
  type Book = {
    id: number;
    name: string;
    author: string;
    price?: number;
  };

  const [book1,setBook1]=useState<Book>({id:1,name:"Java",author:"JafarNezhad",price:58000})


  const [books, setBooks] = useState<Book[]>([
    { id: 1, name: "Csharp", author: "Jafarnezhad" },
    { id: 2, name: "C++", author: "Jafarnezhad", price: 120000 },
  ]);

  const addBookHandler = (newBook:Book) => {
    setBooks([...books, newBook]);
  };

  ///////////////////////////////////////////////////////////////////////////////////////////////

  interface IPerson {
    id: number;
    name: string;
    family: string;
    age: number;
  }
  const [person1, setPerson1] = useState<IPerson>({
    id: 1,
    name: "Mehdi",
    family: "Abbasi",
    age: 43,
  });

  ///////////////////////////////////////////////////////////////////////////////////////////////
  const [people, setPeople] = useState<IPerson[]>([
    { id: 1, name: "Nader", family: "Mohammadi", age: 25 },
    { id: 2, name: "Ali", family: "Ghasemi", age: 18 },
    { id: 3, name: "Reza", family: "Ahmadi", age: 65 },
  ]);

  ///////////////////////////////////////////////////////////////////////////////////////////////

  return (
    <div>
      {/* <h2>Use Class:</h2>
      <ul>
        <li>id: {user.id}</li>
        <li>name: {user.name}</li>
        <li>family: {user.family}</li>
        <li>age: {user.age}</li>
      </ul>
      <hr /> */}

      <h2>Use Type:</h2>
      <ul>
        {books.map((book) => (
          <li>
            {book.name} : {book.price ? book.price : 0}
          </li>
        ))}
      </ul>
      <button onClick={() => addBookHandler({
            id: 3,
            name: "aaaa",
            author: "dddddddd",
            price: 460000,
          })
        }
      >
        Add Book
      </button>
      <hr />

      <h2>Use Interface:</h2>
      <ul>
        <li>id: {person1.id}</li>
        <li>name: {person1.name}</li>
        <li>family: {person1.family}</li>
        <li>age: {person1.age}</li>
      </ul>
      <hr />
      <ul>
        {people.map((person) => (
          <li>
            {person.id} - {person.name} - {person.family} - {person.age}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Comp1;
