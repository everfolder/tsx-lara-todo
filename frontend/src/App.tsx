import './App.css'
import NavigationBlock from './components/NavigationBlock'
import ActiveTasks from "./components/pages/ActiveTasks.tsx"
// import {useState} from "react";

// const [navBlock, setNavBlock] = useState('default')
//
//
// let heading:string = ''
// if (navBlock === 'default') heading = 'ACTIVE TASKS'
// else if (navBlock === 'add') heading = 'ADD A TASK'
// else heading = 'EDIT TASK'

function App() {
    return (
        <>
            <NavigationBlock heading="ACTIVE TASKS" />
            <ActiveTasks />
        </>
    )
}

export default App