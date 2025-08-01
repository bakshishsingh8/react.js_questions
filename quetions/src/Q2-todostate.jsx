import { useState } from "react";

function TodoList() {
    const [task, setTask] = useState('')
    const [list, setList] = useState([])

    const handleAddTask = () => {
        if (task.trim() !== '') {
            setList([...list, { text: task, completed: false }]);
            setTask('');
        }
    };
    const handleToggle = (index) => {
        const newTasks = [...list];
        newTasks[index].completed = !newTasks[index].completed;
        setList(newTasks);
    };

    const handleDelete = (index) => {
        const newTasks = list.filter((_, i) => i !== index);
        setList(newTasks);
    };
    const handleReAdd = (index) => {
        // Get the text of the task to be re-added
        const taskText = list[index].text;
        // Set it into the input field
        setTask(taskText);
        // Remove it from the list
        handleDelete(index);
    };





    return (
        <div className="first-container">

            <div className="second-container">
                <h1> 📝To-Do List</h1>
                <input className="input-container"
                    type="text"
                    placeholder="Enter Task"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />
                <button className="button-container1" onClick={handleAddTask}>Add</button>
            </div>
            <ul className="ul-container">
                {list.map((item, index) => (
                    <li key={index}>

                        <span onClick={() => handleToggle(index)}>{item.text}</span>
                        <button className="button-container2" onClick={() => handleReAdd(index)}>➕</button>
                        <button className="button-container2" onClick={() => handleDelete(index)}>❌</button>
                    </li>
                ))}
            </ul>
        </div>

    )


}

export default TodoList;



