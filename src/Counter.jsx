import { useState } from "react"

export default function Counter() {

    const [count, setCount] = useState(0);

    const handleCounter = () => {
        // console.log('clicked')
        const newCount = count + 1;
        setCount(newCount)
    }

    const counterStyle = {
        border: '2px solid green'
    }

    return (
        <div style={counterStyle}>
            <p>Count: {count}</p>
            <button onClick={handleCounter}>Add</button>
        </div>
    )
}