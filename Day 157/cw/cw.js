 const [data, setData] = useState([]);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products', {
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setData(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching data:', error);
          setError(error);
        }-
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();
    return () => controller.abort();
  }, [])



import React, { useState } from "react";

function C() {
  const [count, setCount] = useState(0);

  const In = () => {
    setCount(count + 1); 

     if (!response.ok) throw new Error('Network response was not ok');
     if (error.name !== 'AbortError') {
          console.error('Error fetching data:', error);
          setError(error);
           if (!controller.signal.aborted) {
          setLoading(false);
        }
  };}}