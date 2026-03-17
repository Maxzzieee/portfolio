"use client";

import { useState } from "react";
import ScrollView from "./components/ScrollView";
import GameView from "./components/GameView";
import Navbar from "./components/Navbar";

export default function Home() {
  const [mode, setMode] = useState<"scroll" | "game">("scroll");

  return (
    <>
      <Navbar mode={mode} setMode={setMode} />
      {mode === "scroll" ? <ScrollView /> : <GameView />}
    </>
  );
}
