import '../styles/components/_FindTaskBlock.scss'
import ButtonAddATask from './UI/ButtonAddATask.tsx'
import FindTaskInput from './UI/FindTaskInput.tsx'
export default function FindTaskBlock () {
    return (
        <div className="under-header-block">
            <FindTaskInput />
            <ButtonAddATask />
        </div>
    )
}