import { useState } from "react"

export default function Batsman(){

    const [runs, setRuns]= useState(0)
    const [sixes, setSixes]= useState(0)

    const randomRuns = () => {
        const randomRuns = runs + Math.floor(Math.random() * 3) + 1;
        setRuns(randomRuns)
    }
    const fourRuns = () => {
        const fourRuns = runs + 4;
        setRuns(fourRuns)
    }
    const sixRuns = () => {
        const sixRuns = runs + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes)
        setRuns(sixRuns)
    }

    return(
        <div>
            {
                runs > 50 && <p>Your Score is 50</p>
            }
            <h2>Name: Bangladeshi Batsman</h2>
            <h2>Runs: {runs}</h2>
            <p>sixes: {sixes}</p>
            <button onClick={randomRuns}>Single Runs</button>
            <button onClick={fourRuns}>Four Runs</button>
            <button onClick={sixRuns}>Six Runs</button>
        </div>
    )
}