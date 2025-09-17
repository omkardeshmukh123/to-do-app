import { useEffect, useRef, useState } from "react";

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

function Todo(props) {
  const [isEditing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");

  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);

  const wasEditing = usePrevious(isEditing);

  function handleChange(event) {
    setNewName(event.target.value);
  }

  
  function handleSubmit(event) {
    event.preventDefault();
    if (newName.trim() !== "") {
      props.editTask(props.id, newName);
      setNewName("");
      setEditing(false);
    }
  }

  const editingTemplate = (
  <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="item-label" htmlFor={props.id}>
          New name for item
        </label>
        <input
          id={props.id}
          className="item"
          type="text"
          value={newName}
          onChange={handleChange}
          ref={editFieldRef}
        />
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn cancel"
          onClick={() => setEditing(false)}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          Save
        </button>
      </div>
    </form>
  );

  const viewTemplate = (
    <div className="item-view">
      <div className="checkbox-group">
        <input
          id={props.id}
          type="checkbox"
          defaultChecked={props.completed}
          onChange={() => props.toggleTaskCompleted(props.id)}
        />
        <label className="item-label" htmlFor={props.id}>
          {props.name}
        </label>
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn edit"
          onClick={() => {
            setEditing(true);
          }}
          ref={editButtonRef}>
          Edit
        </button>
        <button
          type="button"
          className="btn delete"
          onClick={() => props.deleteTask(props.id)}>
          Delete
        </button>
      </div>
    </div>
  );

  useEffect(() => {
    if (!wasEditing && isEditing) {
      editFieldRef.current.focus();
    } else if (wasEditing && !isEditing) {
      editButtonRef.current.focus();
    }
  }, [wasEditing, isEditing]);

  return <li className="item">{isEditing ? editingTemplate : viewTemplate}</li>;
}

export default Todo;
