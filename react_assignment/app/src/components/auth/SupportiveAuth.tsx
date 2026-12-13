import { memo } from "react";


// 2. MEMOIZATION: Prevent unnecessary re-renders for this static component
const SupportiveAuth = memo(() => (
  <div className="flex flex-row justify-center gap-2 mt-4">
    <button
      type="button"
      className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500 hover:bg-gray-600 transition-colors"
    >
      Google
    </button>
    <button
      type="button"
      className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500 hover:bg-gray-600 transition-colors"
    >
      GitHub
    </button>
  </div>
));
export default SupportiveAuth;