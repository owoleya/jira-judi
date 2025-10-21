import { useEffect, useRef, useState } from "react";
import { useTodosStore } from "../shared/todos.store";

export default function TodoResultModal() {
    const todosStore = useTodosStore();
    const todo = useTodosStore((state) => 
        state.todos.find((t) => t.id === state.resultsDecided),
    );

    const [amount, setAmount] = useState<number>(todo?.amount || 0);
    const modalRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!amount && todo) {
            setAmount(todo.amount);
        }

        if (todo) {
            modalRef.current?.showModal();
        } else {
            modalRef.current?.close();
        }
    }, [amount, todo]);

    // Temporary data structure
    type Bet = {
        userId: string;
        amount: number;
        outcome: 'A' | 'B';
    };
    const bets: Bet[] = [
        {
            userId: "1",
            amount: 100,
            outcome: "A",
        },
        {
            userId: "2",
            amount: 100,
            outcome: "B",
        },
        {
            userId: "3",
            amount: 50,
            outcome: "A",
        },
    ];
    const totalPot = bets.reduce((sum, bet) => sum + bet.amount, 0);

    const totalA = bets
    .filter((bet) => bet.outcome === "A")
    .reduce((sum, bet) => sum + bet.amount, 0);

    const totalB = bets
    .filter((bet) => bet.outcome === "B")
    .reduce((sum, bet) => sum + bet.amount, 0);

    const percentA = totalPot ? (totalA / totalPot) * 100 : 0;
    const percentB = totalPot ? (totalB / totalPot) * 100 : 0;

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
                        {/* TODO: update users here */}
                        todosStore.disableGambling();

                        // reset form state
                        setAmount(0);
                        (e.target as HTMLFormElement).reset();
                    }}
                >
                    <h1 className="text-2xl text-bold">Results Decided!</h1>
                    <h3 className="text-md">Current Pot: RM {todo?.amount} </h3>
                    <div className="w-full max-w-md mx-auto space-y-2">
                        {/* Outcome A Bar */}
                        <div className="w-full bg-slate-200 rounded-lg overflow-hidden h-6">
                            <div
                            className="bg-blue-500 h-full transition-all"
                            style={{ width: `${percentA}%` }}
                            />
                        </div>
                        <p className="text-sm text-slate-700">Completed in Time ({percentA.toFixed(1)}%)</p>

                        {/* Outcome B Bar */}
                        <div className="w-full bg-slate-200 rounded-lg overflow-hidden h-6">
                            <div
                            className="bg-red-500 h-full transition-all"
                            style={{ width: `${percentB}%` }}
                            />
                        </div>
                        <p className="text-sm text-slate-700">Missed Deadline ({percentB.toFixed(1)}%)</p>
                    </div>
                    <h3 className="text-md">You won: {percentA/100*totalPot}</h3>
                    <div className="flex gap-3 justify-center">
                        <button
                            type="submit"
                            className="bg-sky-700 text-white rounded-lg px-4 py-2"
                        >
                            Claim Winnings
                        </button>
                        <button
                            type="button"
                            className="bg-red-600 text-white rounded-lg px-4 py-2"
                            onClick={() => todosStore.disableResults()}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </dialog>
        )
    );
}
