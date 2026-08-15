import { useRef } from "react";


function Video()
{

    const videoRef=useRef(null);

    function handleStart()
    {
        videoRef.current.play();
    }
    function handleStop()
    {
        videoRef.current.pause();
    }
    function handleRestart()
    {
        videoRef.current.currentTime=0;
    }
    return(
        <>
        <video ref={videoRef} src="/WhatsApp Video 2026-07-10 at 1.39.06 PM.mp4" width="100px" height="200px"></video>
        <div>
            <button onClick={handleStart}>start</button>
            <button onClick={handleStop}>pause </button>
            <button onClick={handleRestart}>Restart</button>
        </div>
        </>
    )
}

export default Video;