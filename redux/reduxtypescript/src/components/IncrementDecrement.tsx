import type { RootState } from "../app/store"
import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "../app/features/counter/counterSlice"
import { Outlet } from "react-router-dom"

export default function IncrementDecrement(){
    const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div className="m-2 p-2 h-auto w-[90%] text-white flex justify-center items-center flex-col border border-1 rounded border-slate-100">
        <button className="p-1 m-1 w-15 h-10 rounded-md bg-blue-500 hover:bg-blue-400 duration-75"
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
        Increment
        </button>
        <button className="p-1 m-1 w-15 h-10 rounded-md bg-blue-500 hover:bg-blue-400 duration-75"
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
        Decrement
        </button>
        <div className="pl-4 text-xl font-bold size-10 border-1 border-slate-100 rounded-md duration-300">{count}</div>
        <Outlet/>
    </div>
  )
}