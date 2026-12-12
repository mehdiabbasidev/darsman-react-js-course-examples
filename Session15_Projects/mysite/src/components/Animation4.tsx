import React, { useState } from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "../styles/style.css";

const Animation2 = () => {
  type Item = {
    id: number;
    isEnter: boolean;
  };

  const [items, setItems] = useState<Item[]>([{ id: 1, isEnter: true }]);

  const addNewItem = () => {
    const newId: number = items.length + 1;
    setItems([...items, { id: newId, isEnter: true }]);
  };

  const removeItem = (id) => {
    const itemIndex = items.findIndex((item) => item.id === id);
    items.splice(itemIndex, 1);
    setItems([...items]);
  };

  return (
    <div>
      <h2 className="title2">React Transition Group - TransitionGroup</h2>
      <div className="box-button">
        <button onClick={addNewItem}>Add Item</button>
      </div>
      <div style={{margin:"0 auto",width:"50%"}}>
      <TransitionGroup>
        {items.map((item) => (
          <CSSTransition
            in={item.isEnter}
            timeout={500}
            classNames="my-slide"
            key={item.id}
          >
            <div className="box2" onClick={() => removeItem(item.id)}>
              Item_{item.id}
            </div>
          </CSSTransition>
        ))}
      </TransitionGroup>
      </div>
    </div>
  );
};

export default Animation2;
