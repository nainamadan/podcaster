import React, { useEffect, useRef, useState } from "react";
import { IoPlayBack, IoPlayForward } from "react-icons/io5";
import { FaPause } from "react-icons/fa";
import { FaPlay } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import { playerActions } from "../../store/player";

const AudioPlayer = () => {
  const [isSongPlaying, setIsSongPlaying] = useState(false); // track play/pause
  const [duration, setDuration] = useState(0); // store song duration in seconds
  const [currentTime, setCurrentTime] = useState(0); // track current time for progress bar

  const dispatch = useDispatch();
  const audioRef = useRef();

  // Redux state
  const playerDivState = useSelector((state) => state.player.isplayerdiv);
  const songPath = useSelector((state) => state.player.songpath);
  const img = useSelector((state) => state.player.img);

  // Close player and reset Redux state
  const closeAudioPlayerDiv = (e) => {
    e.preventDefault();
    dispatch(playerActions.closediv());
    dispatch(playerActions.changeimage(""));
    dispatch(playerActions.changesong());
  };

  // Play/pause toggle
  const handlePodcastPlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (!isSongPlaying) {
        await audio.play(); // may fail if user hasn't interacted
        setIsSongPlaying(true);
      } else {
        audio.pause();
        setIsSongPlaying(false);
      }
    } catch (err) {
      console.warn("Playback failed:", err);
    }
  };

  // Update currentTime for progress bar
  const handleTimeUpdate = () => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
  };

  // Update duration when metadata is loaded
  const handleLoadedMetadata = () => {
    if (audioRef.current) setDuration(audioRef.current.duration);
  };

  // Setup listeners when songPath changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    // Autoplay on song change (optional)
    handlePodcastPlay();

    return () => {
      // Cleanup listeners safely
      if (audio) {
        audio.removeEventListener("timeupdate", handleTimeUpdate);
        audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      }
    };
  }, [songPath]);

  // Format time in mm:ss
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
  };
const backward = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = Math.max(audio.currentTime - 10, 0); // ensure >= 0
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Skip forward 10 seconds
  const forward = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = Math.min(audio.currentTime + 10, audio.duration); // ensure <= duration
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };
  return (
    <div
      className={`${
        playerDivState ? "fixed" : "hidden"
      } bottom-0 left-0 w-full bg-zinc-900 rounded px-4 py-4 text-zinc-100 flex items-center gap-4`}
    >
      {/* Song image */}
      <div className="hidden md:block w-1/3">
        <img src={img} alt="" className="size-12 rounded-full object-cover" />
      </div>

      {/* Controls */}
      <div className="w-full md:w-1/3 flex flex-col items-center justify-center">
        <div className="w-full flex items-center justify-center text-xl gap-4">
          <button onClick={backward}>
            <IoPlayBack />
          </button>
          <button onClick={handlePodcastPlay}>
            {isSongPlaying ? <FaPause /> : <FaPlay />}
          </button>
          <button onClick={forward}>
            <IoPlayForward />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full flex items-center justify-center mt-2">
          <input
            type="range"
            min={0}
            max={duration || 0}
            value={currentTime}
            onChange={(e) => {
              if (audioRef.current) audioRef.current.currentTime = e.target.value;
            }}
            className="w-full hover:cursor-pointer"
          />
        </div>

        {/* Time display */}
        <div className="w-full flex items-center justify-between text-sm">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Close button */}
      <div className="w-1/3 flex flex-col items-center justify-end right-0">
        <button onClick={closeAudioPlayerDiv}>
          <ImCross />
        </button>
      </div>

      {/* Audio element */}
      <audio ref={audioRef} src={songPath}></audio>
    </div>
  );
};

export default AudioPlayer;

