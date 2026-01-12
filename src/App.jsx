import { useState, useEffect, useRef } from "react";

export default function App() {
  const [array, setArray] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  
  // New State: Track indices for coloring
  const [comparingIndices, setComparingIndices] = useState([]); // Array of [i, j]
  const [sortedIndices, setSortedIndices] = useState([]); // Array of indices that are done
  
  const stopRef = useRef(false);

  useEffect(() => {
    generateNewArray();
  }, []);

  function generateNewArray() {
    if (isSorting) return;
    const newArr = [];
    for (let i = 0; i < 20; i++) {
      newArr.push(Math.floor(Math.random() * 300) + 20);
    }
    setArray(newArr);
    // Reset colors
    setComparingIndices([]);
    setSortedIndices([]);
  }

  // Helper for delay
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function bubbleSort() {
    setIsSorting(true);
    stopRef.current = false;
    
    // Reset sorted state before starting
    setSortedIndices([]);

    let arr = [...array];

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        
        // 1. Check stop signal
        if (stopRef.current) {
          setIsSorting(false);
          setComparingIndices([]);
          return;
        }

        // 2. Update State to show comparison (Red color)
        setComparingIndices([j, j + 1]);

        // 3. Wait to let user see the comparison
        await sleep(50);

        // 4. Swap logic
        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          
          // Update the array state to reflect the swap visually
          setArray([...arr]);
        }
      }
      
      // 5. Mark the last element of this pass as sorted (Blue color)
      // We use a functional update to keep previous sorted indices
      setSortedIndices((prev) => [...prev, arr.length - 1 - i]);
    }
    
    // Cleanup
    setComparingIndices([]);
    setIsSorting(false);
  }

  function stopSorting() {
    stopRef.current = true;
  }

  // Helper to determine bar color based on index and state
  const getBarColor = (index) => {
    if (comparingIndices.includes(index)) return "red";
    if (sortedIndices.includes(index)) return "green";
    return "#0a33ac"; // Default green
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
        backgroundColor: "#f0f0f0",
      }}
    >
      <h1>React Sorting Visualizer</h1>

      <div>
        <button onClick={generateNewArray} disabled={isSorting}>
          Generate New Array
        </button>
        <button
          onClick={bubbleSort}
          disabled={isSorting}
          style={{ marginLeft: 10 }}
        >
          Start Bubble Sort
        </button>
        <button
          onClick={stopSorting}
          disabled={!isSorting}
          style={{ marginLeft: 10 }}
        >
          Stop Sorting
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          height: 320,
          gap: 2,
          width: "80vw",
          maxWidth: 800,
          border: "1px solid #ccc",
          backgroundColor: "white",
          padding: 10,
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          borderRadius: 8,
        }}
      >
        {array.map((height, idx) => (
          <div
            key={idx}
            className="bar"
            style={{
              // Determine color via function instead of DOM manipulation
              backgroundColor: getBarColor(idx),
              height: `${height}px`,
              width: 15,
              transition: "height 0.1s ease, background-color 0.1s ease",
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}