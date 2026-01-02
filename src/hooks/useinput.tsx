import { useState, ChangeEvent, FormEvent, useEffect } from "react"

type Tarea = {
  id: number
  text: string
}

function UseInput() {
  const [editId, setEditId] = useState<number | null>(null)
  const [editText, setEditText] = useState("")
  const [tareas, setTareas] = useState<Tarea[]>([])
  const [input, setInput] = useState<string>("")

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim()) return

    setTareas(prev => [
      ...prev,
      {
        id: Date.now(),
        text: input
      }
    ])

    setInput("")
  }
  const iniciarEdicion = (t: Tarea) => {
    setEditId(t.id)
  }

  const guardarEdicion = () => {
    setTareas(prev =>
      prev.map(t =>
        t.id === editId ? { ...t, text: editText } : t
      )
    )
    setEditId(null)
    setEditText("")
  }

  // Guardar tareas
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas))
  }, [tareas])

  // Cargar tareas
  useEffect(() => {
    const data = localStorage.getItem("tareas")
    if (data) {
      setTareas(JSON.parse(data))
    }
  }, [])

  const eliminar = (id: number) => {
    setTareas(prev => prev.filter(t => t.id !== id))
  }

  return {
    input,
    onChange,
    onSubmit,
    tareas,
    eliminar,
    iniciarEdicion,
    editId,
    guardarEdicion,
    editText,
    setEditText

  }
}

export default UseInput
