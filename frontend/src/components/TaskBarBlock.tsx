import {useEffect, useState} from "react";
import {getTasks, type Task} from "../services/taskService.ts";


export const TaskBarBlock = () => {

    const [tasks, setTasks] = useState<Task[]>([])

    useEffect(() => {
        const getAllTasks = async () => {
            try{
                const data = await getTasks()
                setTasks(data ?? [])
            } catch (e) {
                console.log(e)
            }
        }
        getAllTasks()
    }, [])

    return (
        <div>
            *list of tasks*
        </div>
    )
}