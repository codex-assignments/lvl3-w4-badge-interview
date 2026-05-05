import { useEffect, useState } from "react";

import "./App.css";
import { supabase } from "../supabase";

function App() {
  const [customers, setCustomers] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function getCustomers() {
      const { data } = await supabase.from("customers").select("*")
      setCustomers(data)
    }
    getCustomers()
}, [])


  return (
    <>
      <h1>Customers</h1>
      {customers.map((customer) => (
        <div>
          <p>{customer.first_name}</p>
        </div>
      ))

      }
      
    </>
  );
}

export default App;
