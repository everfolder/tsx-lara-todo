import { apiFetch } from "../api/apiFetch"

export interface TaskInput {
    name: string,
    status: string,
}
export interface Task {
    id: number,
    name: string,
    status: string,
    created_at: string,
    updated_at: string,
}
export const getTasks = (): Promise<Task[] | null> => {
    return apiFetch<Task[]>("/tasks", {
        method: "GET"
    })
}
    
export const createTask = (data: TaskInput): Promise<Task  | null> => {
    return apiFetch<Task>("/tasks", {
        method: "POST",
        body: JSON.stringify(data),
    })
}

export const updateTask = (data: TaskInput, id: number): Promise<Task  | null> => {
    return apiFetch<Task>(`/tasks/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    })
}

export const deleteTask = (id: number): Promise<null> => {
    return apiFetch<null>(`/tasks/${id}`, {
        method: "DELETE"
    })
}