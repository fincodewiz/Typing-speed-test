import { useState, useEffect } from "react";
// import dataJson from "../data.json";

type Item = { id: number; text: string };

const DataFetcher = () => {
  const [data, setData] = useState<Item[]>([]);
  console.log(data);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Define an asynchronous function inside the effect
    const fetchData = async () => {
      try {
        const response = await fetch("/data.json");
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        setData(result.easy);
      } catch (err: unknown) {
        if (err instanceof Error) {
          console.error(err.message);
          setError(err);
        } else {
          console.error(String(err));
          setError(new Error(String(err)));
        }
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      {data.map((item: Item, i: number) => (
        <p key={item.id ?? i}>{item.text}</p>
      ))}
      {error && <div className="error">Error: {error.message}</div>}
    </div>
  );
};

export default DataFetcher;
