"use client";
import useShortcuts from "@/lib/shortcuts/useShortcuts";
import React, { useState, useEffect, useCallback } from "react";

// Define types
type Position = { row: number; col: number };

const HighlightableTable: React.FC = () => {
  // Initialize table data
  const initialData = [
    ["Task 1", "In Progress", "John Doe", "2023-05-15", "Medium", "Notes..."],
    ["Task 2", "Completed", "Jane Smith", "2023-05-10", "Low", "All done!"],
    ["Task 3", "Not Started", "Bob Johnson", "2023-05-20", "High", "Urgent"],
  ];

  const [selectedCell, setSelectedCell] = useState<Position>({
    row: 0,
    col: 0,
  });

  // Here we are calling this useShortcuts() context
  const { register, unregister } = useShortcuts();

  // Handle cell selection
  const handleCellClick = (row: number, col: number) => {
    setSelectedCell({ row, col });
  };

  // Register keyboard shortcuts
  useEffect(() => {
    // Arrow up
    register({ key: "ArrowUp" }, () => {
      setSelectedCell((prev) => ({
        ...prev,
        row: Math.max(0, prev.row - 1),
      }));
    });

    // Arrow down
    register({ key: "ArrowDown" }, () => {
      setSelectedCell((prev) => ({
        ...prev,
        row: Math.min(initialData.length - 1, prev.row + 1),
      }));
    });

    // Arrow left
    register({ key: "ArrowLeft" }, () => {
      setSelectedCell((prev) => ({
        ...prev,
        col: Math.max(0, prev.col - 1),
      }));
    });

    // Arrow right
    register({ key: "ArrowRight" }, () => {
      setSelectedCell((prev) => ({
        ...prev,
        col: Math.min(initialData[0].length - 1, prev.col + 1),
      }));
    });

    // Home key - go to first column
    register({ key: "Home" }, () => {
      setSelectedCell((prev) => ({ ...prev, col: 0 }));
    });

    // End key - go to last column
    register({ key: "End" }, () => {
      setSelectedCell((prev) => ({ ...prev, col: initialData[0].length - 1 }));
    });

    // Cleanup on unmount
    return () => {
      unregister({ key: "ArrowUp" });
      unregister({ key: "ArrowDown" });
      unregister({ key: "ArrowLeft" });
      unregister({ key: "ArrowRight" });
      unregister({ key: "Home" });
      unregister({ key: "End" });
    };
  }, [register, unregister, initialData.length]);

  // Render the table header
  const renderHeader = () => (
    <div className="flex bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-t-lg">
      {["Task", "Status", "Assignee", "Due Date", "Priority", "Notes"].map(
        (header, index) => (
          <div key={index} className="flex-1 p-3 font-semibold text-center">
            {header}
          </div>
        )
      )}
    </div>
  );

  // Render the table body
  const renderBody = () => (
    <div className="border border-gray-300 rounded-b-lg">
      {initialData.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`flex border-b border-gray-300 last:border-b-0 ${
            rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50"
          }`}
        >
          {row.map((cell, colIndex) => (
            <div
              key={colIndex}
              className={`flex-1 p-3 min-h-[60px] flex items-center relative transition-all duration-200 ${
                selectedCell.row === rowIndex && selectedCell.col === colIndex
                  ? "ring-4 ring-blue-500 bg-blue-50 transform scale-[1.02] z-10 shadow-md"
                  : "hover:bg-gray-100 cursor-pointer"
              }`}
              onClick={() => handleCellClick(rowIndex, colIndex)}
              tabIndex={0}
            >
              <span className="w-full overflow-hidden text-ellipsis whitespace-nowrap">
                {cell}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            ShortCut example table
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Click on any cell to highlight it. Use keyboard arrows to navigate.
          </p>

          {/* Table made with divs */}
          <div className="mb-8">
            {renderHeader()}
            {renderBody()}
          </div>

          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              Keyboard Shortcuts:
            </h2>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>Ctrl+S to save </li>
              <li>↑ Arrow Up: Move selection up</li>
              <li>↓ Arrow Down: Move selection down</li>
              <li>← Arrow Left: Move selection left</li>
              <li>→ Arrow Right: Move selection right</li>
              <li>Home: Move to first column</li>
              <li>End: Move to last column</li>
            </ul>
          </div>

          <div className="mt-6 text-center text-sm text-gray-500">
            <p>
              Current selection: Row {selectedCell.row + 1}, Column{" "}
              {selectedCell.col + 1}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HighlightableTable;
