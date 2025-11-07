import React, {useState} from "react";

interface item {
    id: number;
    text: string;
    active: boolean;
}

export const TodoList: React.FC = () => {
    const [todos, setTodos] = useState<item []> ([])

    const [input, setInput] = useState<string>("");
    
    const [selected, setSelected] = useState<number []>([]);

    const handleAddValue = () => {
        if (input.length > 0) {
            const newTodos: item = {id: Date.now(), text: input, active: false};
            setTodos([...todos, newTodos]);
            setInput('');
        }
    }

    const handleDeleteOption = (id: number) => {
        debugger;
        const itemHasDelete = todos.filter((todo) => todo.id !== id);
        setTodos(itemHasDelete);
    }

    const toggleCheck = (id: number) => {
        setSelected(select => select.includes(id) ? select.filter(x => x !== id) : [...select, id])
    }
    
    const handelDeleteSelectedOption = () => {
        setTodos(todo => todo.filter(item => !selected.includes(item.id)));
        setSelected([]);
    }

    return (
    <div className="container">
        <div className="title">
            TODO LIST
        </div>

        <div className="todo-container">
            <input type="text" name="" id="" onChange={(e) => setInput(e.currentTarget.value)}/>
            <button onClick={handleAddValue}>ADD</button>

            <ul>
                {todos.map((todo) => (
                     <li key={todo.id} style={{display: 'flex', alignContent: 'center', alignItems: 'center'}}>
                        <input type="checkbox" name="checkbox" id="checkbox" onChange={() => toggleCheck(todo.id)}/>
                        {todo.text}
                        <div onClick={() => handleDeleteOption(todo.id)}>(X)</div>
                    </li>
                ))}
                {/* <li>Item 1</li>
                <li>Item 2</li> */}
            </ul>

            <div className="btn-delete-option">
                <button onClick={handelDeleteSelectedOption}>Delete</button>
            </div>
        </div>
    </div>)
}