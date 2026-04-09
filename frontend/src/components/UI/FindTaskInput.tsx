import '../../styles/UI/FindTaskInput.scss'
export default function FindTaskInput() {
    return (
        <form className="find-task-input">
            <input id="findTaskInput" type="text" placeholder="Find task" className="find-task-input__input" />
            <button className="find-task-input__button">*icon*</button>
        </form>
    )
}