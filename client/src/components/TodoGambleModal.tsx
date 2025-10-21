import { useEffect, useRef, useState } from "react";
import { useTodosStore } from "../shared/todos.store";

export default function TodoGambleModal() {
    const todosStore = useTodosStore();
    const todo = useTodosStore((state) => 
        state.todos.find((t) => t.id === state.currentlyGambling),
    );

    const [betAmount, setBetAmount] = useState<number>(0);
    const [selectedOutcome, setSelectedOutcome] = useState<"A" | "B" | null>(null);
    const modalRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (todo) {
            modalRef.current?.showModal();
        } else {
            modalRef.current?.close();
        }
    }, [todo]);

    return (
        todo && (
            <dialog
                ref={modalRef}
                className="rounded-2xl border-2 border-slate-400 m-auto"
            >
                <form
                    className="flex flex-col gap-3 py-3 px-4  bg-slate-300 min-w-[300px]"
                    onSubmit={(e) => {
                        e.preventDefault();
                        todosStore.updateTodo(todo.id, { amount: todo?.amount + betAmount });
                        todosStore.disableGambling();

                        // reset form state
                        setBetAmount(0);
                        setSelectedOutcome(null);
                        (e.target as HTMLFormElement).reset();
                    }}
                >
                    <h1 className="text-2xl text-bold">Place your bets!</h1>
                    <h3 className="text-md">Choose Outcomes:</h3>
                    <div className="flex gap-3 justify-center">
                        <button
                            type="submit"
                            className={`bg-green-600 text-white rounded-lg px-4 py-2 w-full hover:cursor-pointer ${
                                selectedOutcome === "A"
                                    ? "ring-2 ring-black"
                                    : ""
                            }`}
                            onClick={() => setSelectedOutcome("A")}
                        >
                            Completed in Time
                        </button>
                        <button
                            type="button"
                            className={`bg-green-600 text-white rounded-lg px-4 py-2 w-full hover:cursor-pointer ${
                                selectedOutcome === "B"
                                    ? "ring-2 ring-black"
                                    : ""
                            }`}
                            onClick={() => setSelectedOutcome("B")}
                        >
                            Missed Deadline
                        </button>
                    </div>
                    <h3 className="text-md">Current Pot: RM {todo?.amount} </h3>
                    <input
                        type='number'
                        required
                        autoFocus
                        onChange={(e) => {
                            setBetAmount(Number(e.target.value)); 
                        }}
                        className="rounded-xl p-3 w-full bg-slate-100 outline-slate-500"
                    />
                    <div className="flex gap-3 justify-center">
                        <button
                            type="submit"
                            className="bg-sky-700 text-white rounded-lg px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={betAmount < 1 && betAmount != null}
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
