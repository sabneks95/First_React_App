import { useEffect, useRef, useState } from "react"


export function ThrottleDemo() {

    // const [today, setToday] = useState(new Date());
    const [ms, setMs] = useState(0)
    const [sec, setSec] = useState(0)
    const [min, setMin] = useState(0)
    const [hrs, setHrs] = useState(0)

    let msRef = useRef(0);
    let secRef = useRef(0);
    let minRef = useRef(0);
    let watchTask = useRef(null);

    // function Clock() {
    //     setToday(new Date());
    // }

    function StopClock() {
        msRef.current = msRef.current + 1;
        setMs(msRef.current);
        if (msRef.current === 999) {
            msRef.current = 0;
            secRef.current = secRef.current + 1;
            setSec(secRef.current);
            if (secRef.current === 59) {
                secRef.current = 0;
                minRef.current = minRef.current + 1;
                setMin(minRef.current);
            }
        }
    }

    function handleStartClick() {
        watchTask.current = setInterval(StopClock, 1)
    }

    function handleStopClick() {
        clearInterval(watchTask.current);
    }

    useEffect(() => {
        // setInterval(Clock, 1000)

    }, [])

    return (
        // <p className="text-center fs-2 fw-bold">{today.toLocaleTimeString()}</p>
        <div className="container-fluid d-flex justify-content-center">
            <div>
                <div className="row mt-4 fs-1 border border-1 border-dark">
                    <div className="col">
                        {hrs}
                    </div>
                    <div className="col">
                        :
                    </div>
                    <div className="col">
                        {min}
                    </div>
                    <div className="col">
                        :
                    </div>
                    <div className="col">
                        {sec}
                    </div>
                    <div className="col">
                        :
                    </div>
                    <div className="col">
                        {ms}
                    </div>
                </div>
                <div className="mt-3">
                    <button className="btn btn-primary" onClick={handleStartClick}>Start</button>
                    <button className="btn mx-2 btn-warning" onClick={handleStopClick}>STOP</button>
                </div>
            </div>
        </div>
    )
}