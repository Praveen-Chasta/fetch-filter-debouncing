import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchedData = async () => {
      try {
        setLoading(true);

        const receiveData = await axios.get(
          "https://jsonplaceholder.typicode.com/todos"
        );
        setData(receiveData.data);
        setFilterData(receiveData.data)
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchedData();
  }, []);

  let debounceTimeout;

  const filterDataList = (value) => {
    // clear previous timeout
    if (debounceTimeout) clearTimeout(debounceTimeout);
    
    debounceTimeout = setTimeout(() => {
       let filter = data.filter((item) => item.title.toLowerCase().includes(value.toLowerCase()))
       setFilterData(filter)
    }, 500)
    
  }

  return (
    <div className="App">
      <input type="text" placeholder="Search todos..." onChange = {(e) => filterDataList(e.target.value)}/>
      <ul>
        {loading ? (
          <p>Loading...</p>
        ) : filterData.length > 0 ? (
          filterData.map((item, index) => <li key={index}>{item.title}</li>)
        ) : (
          <p>No Data Found</p>
        )}
      </ul>
    </div>
  );
}

export default App;
