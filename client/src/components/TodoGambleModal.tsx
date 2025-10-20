import { useEffect, useRef, useState } from "react";
import { useTodosStore } from "../shared/todos.store";

export default function TodoGambleModal() {
    const todosStore = useTodosStore();
    const todo = useTodosStore((state) => 
        state.todos.find((t) => t.id === state.currentlyGambling),
    );

    const [amount, setAmount] = useState(todo?.amount || 0);
    const [error, setError] = useState("");
    const modalRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!amount && todo) {
            setAmount(todo.amount);
        }

        if (todo && !error) {
            modalRef.current?.showModal();
        } else {
            modalRef.current?.close();
        }
    }, [amount, todo]);

    return (
        todo && (
            <dialog
                ref={modalRef}
                className="rounded-2xl border-2 border-slate-400 m-auto"
            >
                <form
                    className="flex flex-col gap-3 py-3 px-4  bg-slate-300 min-w-[300px]"
                    onSubmit={(e) => {
                        if (amount < 1) {
                            setError("Amount must be 1 or greater");
                            return;
                        }

                        e.preventDefault();
                        todosStore.updateTodo(todo.id, { amount: todo?.amount + amount });
                        todosStore.disableGambling();

                        // reset form state
                        setAmount(0);
                        setError("");
                        (e.target as HTMLFormElement).reset();
                    }}
                >
                    <h1 className="text-2xl text-bold">Place your bets!</h1>
                    <h3 className="text-md">Current Pot: RM {todo?.amount} </h3>
                    <input
                        type='number'
                        required
                        autoFocus
                        onChange={(e) => {
                            setAmount(Number(e.target.value)); 
                            if (error) setError("");
                        }}
                        className="rounded-xl p-3 w-full bg-slate-100 outline-slate-500"
                    />
                    {/* Error message if non-positive number */}
                    {error && <p className="text-red-600 text-sm">{error}</p>}
                    <div className="flex gap-3 justify-center">
                        <button
                            type="submit"
                            className="bg-sky-700 text-white rounded-lg px-4 py-2"
                        >
                            Bet
                        </button>
                        <button
                            type="button"
                            className="bg-red-600 text-white rounded-lg px-4 py-2"
                            onClick={() => todosStore.disableGambling()}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </dialog>
        )
    );
}
