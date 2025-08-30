"use client";
import useShortcuts from "@/lib/shortcuts/useShortcuts";
import { useEffect } from "react";

export default function Header() {
  const { register, unregister } = useShortcuts();

  useEffect(() => {
    register({ key: "S", modifiers: ["Ctrl"] }, () => {
      const filename = prompt("Please give name for file to save : ");
      alert("You have entered file name : " + filename);
    });

    return () => {
      unregister({ key: "S", modifiers: ["Ctrl"] });
    };
  }, []);
  return (
    <header className="bg-gray-700 sticky top-0 text-white text-center py-2">
      Keyboard shortcut handling
    </header>
  );
}
