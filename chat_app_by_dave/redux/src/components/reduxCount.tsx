import { increment, decrement } from '../store/counterSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export default function ReduxCount() {
    const count = useAppSelector((state) => state.counter.value);
    const dispatch = useAppDispatch();

    return (
        <>
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white gap-6">
                <h1 className="text-xl font-bold">Redux Toolkit + Tailwind + TS</h1>
                <p className="text-2xl">Count: {count}</p>
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-green-500 rounded hover:bg-green-600" onClick={() => dispatch(increment())}>
                        +
                    </button>
                    <button className="px-4 py-2 bg-red-500 rounded hover:bg-red-600" onClick={() => dispatch(decrement())}>
                        -
                    </button>
                </div>
            </div>
        </>
    );
}