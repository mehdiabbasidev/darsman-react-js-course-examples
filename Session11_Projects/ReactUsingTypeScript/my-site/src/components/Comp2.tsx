import React, { useState } from "react";

// Type vs Interface
const Comp2 = () => {

  //inheritance in interface
  interface IUser {
    name: string;
  }

  interface IMember extends IUser {
    department: string;
  }

  const [member, setMember] = useState<IMember>({
    name: "mehdi",
    department: "IT",
  });

  ///////////////////////////////////////////////////////////
  //mearge in interface
  interface Book {
    id: number;
  }

  interface Book {
    name: string;
  }

  const [myBook, setMyBook] = useState<Book>({ id: 100, name: "Csharp" });

  ///////////////////////////////////////////////////////////
  //union and intersection (& , |)
  type Message = {
    msgType: "text" | "image" ; 
    msgContent: string;
  };

  const [messages, setMsg] = useState<Message[]>(
    [
      { msgType: "text", msgContent: "Hello" },
      { msgType: "image",msgContent: "https://darsman.com/Images/MasterFrontEnd/header-front-end.webp"},
      { msgType: "text", msgContent: "Hello" },
      { msgType: "text", msgContent: "Hello" },
      { msgType: "image", msgContent: "https://darsman.com/Images/MasterFrontEnd/header-front-end.webp" },
      { msgType: "text", msgContent: "Hello" },
      { msgType: "text", msgContent: "Hello" },
      { msgType: "text", msgContent: "Hello" },
    ]);

  ///////////////////////////////////////////////////////////
  //union and intersection (& , |)
  type User = {
    id: number;
    name: string;
  };

  type Admin = User & {
    role: "admin";
    permissions: string[];
  };

  type Moderator = User & {
    role: "moderator";
    canDelete: boolean;
  };

  type RegularUser = User & {
    role: "user";
    isPremium: boolean;
  };

  const [users, setUsers] = useState<RegularUser[]>([
    { id: 1, name: "Ali", role: "user", isPremium: true },
    { id: 2, name: "Ahmad", role: "user", isPremium: false },
    { id: 3, name: "Reza", role: "user", isPremium: true },
  ]);
  ///////////////////////////////////////////////////////////

  return (
    <div>
      <h4>
        Member : {member.name} - {member.department}
      </h4>
      <hr />
      <h4>
        myBook : {myBook.id} - {myBook.name}
      </h4>
      <hr />
      {messages.map((msg) =>
        msg.msgType === "text" ? (<h2>{msg.msgContent}</h2>) : (<img src={msg.msgContent} alt="" style={{ width: 200 }} />)
      )}
      <hr />
      <ul>
        {users.map((user) => (
          <li style={{ color: `${user.isPremium ? "green" : "red"}` }}>
            id:{user.id} - name:{user.name} - role:{user.role}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Comp2;
