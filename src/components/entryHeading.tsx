import { useEffect, useState } from "react"
import { useAppSelector } from "@/lib/redux/hooks"



export default function EntryHeading() {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul",
                        "Aug", "Sep", "Oct", "Nov", "Dec",]

    const [time, setTime] = useState(new Date())
    const day = time.getDate().toString().padStart(2, "0")
    const month = monthNames[time.getMonth()]
    const year = time.getFullYear()

    const selectedJournal = useAppSelector(state => state.journal.selectedJournal)


    useEffect(() => {
        setInterval(() => setTime(new Date()), 1000)
        console.log("day: ", day)
    }, [])

    return (
        <div className="flex flex-col justify-center items-center w-full h-full">
            <h2 className="text-sm font-medium">{`${day}-${month}-${year} ${time.toLocaleTimeString()}`}</h2>
            <h1 className="text-2xl font-bold">{selectedJournal?.name}</h1>
        </div>
    )
}