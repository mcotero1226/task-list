import UseInput from "../hooks/useinput"
import Pagina from "./pagina"

function Input() {
  const {
    input,
    onChange,
    onSubmit,
    tareas,
    eliminar,
    editId,
    editText,
    iniciarEdicion,
    guardarEdicion,
    setEditText
  } = UseInput()

  return (
    <Pagina>
      <div className="relative z-10 flex items-center justify-center min-h-[600px]">

        <div className="
          w-full max-w-2xl
          bg-black/35 backdrop-blur-2xl
          border border-red-900/20
          rounded-3xl
          p-10
          shadow-[0_0_80px_rgba(127,29,29,0.12)]
        ">

          <h2 className="
            text-2xl font-semibold
            text-zinc-200
            mb-8
            text-center
            tracking-wide
          ">
            Task Manager
          </h2>

          {/* INPUT PRINCIPAL */}
          <form onSubmit={onSubmit}>
            <input
              value={input}
              onChange={onChange}
              placeholder="Escribe una tarea y presiona Enter..."
              className="
                w-full px-6 py-4
                text-lg
                rounded-2xl
                bg-black/50
                text-zinc-100
                placeholder-zinc-500
                border border-red-900/30
                focus:outline-none
                focus:ring-2 focus:ring-red-900/40
                transition-all
              "
            />
          </form>

          <ul className="mt-8 space-y-3">
            {tareas.map(t => (
              <li
                key={t.id}
                className="
                  flex items-center justify-between
                  px-6 py-3
                  rounded-2xl
                  bg-black/45
                  border border-red-900/10
                  text-zinc-300
                "
              >
                {editId === t.id ? (
                  <input
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                    className="
                      flex-1 bg-transparent
                      border-b border-red-800
                      text-zinc-100
                      focus:outline-none
                      text-lg
                    "
                  />
                ) : (
                  <span className="truncate text-lg">{t.text}</span>
                )}

                <div className="flex gap-4 ml-4 text-lg">
                  {editId === t.id ? (
                    <button
                      onClick={guardarEdicion}
                      className="text-emerald-400 hover:text-emerald-500"
                    >
                      ✔
                    </button>
                  ) : (
                    <button
                      onClick={() => iniciarEdicion(t)}
                      className="text-amber-400 hover:text-amber-500"
                    >
                      ✎
                    </button>
                  )}

                  <button
                    onClick={() => eliminar(t.id)}
                    className="text-red-700 hover:text-red-600"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </Pagina>
  )
}

export default Input
