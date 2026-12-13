import React from "react";

export default function Music() {
    const [text, setText] = React.useState<string>("text-black-500");
    const [background, setBackground] = React.useState<string>("bg-gray-400");

    return (
        <div className={`w-full h-auto ${text} ${background}`}>
            <div className="p-4 m-4 w-full h-auto flex flex-col">
                <div className="p-2 m-2 h-auto bg-gray-300 rounded-lg">A</div>
                <div className="p-2 m-2 h-auto bg-gray-300 rounded-lg">B</div>
            </div>
        </div>
    );
}




