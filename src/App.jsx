import React, { useState, useEffect, useRef } from "react"

function App() {
  const [time, setTime] = useState(10)
  const [clicks, setClicks] = useState(0)
  const imgRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    if (time > 0) {
      const timer = setInterval(() => {
        setTime(prev => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else {
      alert(`You clicked ${clicks} times`)
    }
  }, [time])

  const zoomIn = () => {
    if (imgRef.current) {
      imgRef.current.style.transform = "scale(1.5)"
      imgRef.current.style.transition = "transform 0.3s ease"
    }
  }

  const zoomOut = () => {
    if (imgRef.current) {
      imgRef.current.style.transform = "scale(1)"
    }
  }

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) videoRef.current.play()
      else videoRef.current.pause()
    }
  }

  const forward = () => {
    if (videoRef.current) videoRef.current.currentTime += 5
  }

  const backward = () => {
    if (videoRef.current) videoRef.current.currentTime -= 5
  }

  return (
    <div>
      <h1>Time {time}</h1>
      <button onClick={() => setClicks(prev => prev + 1)}>Click me</button>
      <p>Clicks: {clicks}</p>

      <div>
        <img
          ref={imgRef}
          onMouseEnter={zoomIn}
          onMouseLeave={zoomOut}
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIu_jUBKhQw4UT4YI_jvRLRq6JZDFq6duvMw&s"
          alt="zoomable"
          width="400"
          height="250"
        />
      </div>

      <div>
        <video
          ref={videoRef}
          width="400"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
        ></video>
        <div>
          <button onClick={handlePlayPause}>start / pause</button>
          <button onClick={backward}> -5s</button>
          <button onClick={forward}> +5s</button>
        </div>
      </div>
    </div>
  )
}

export default App
