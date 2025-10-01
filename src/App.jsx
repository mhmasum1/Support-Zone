import { useState, useEffect } from 'react';
import './App.css';
import CustomerTickets from './components/CustomerTickets/CustomerTickets';
import Hero from './components/Hero/Hero';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import { ToastContainer } from 'react-toastify';

function App() {
  const [inproggesCount, setInproggesCount] = useState(0);
  const [resolveCount, setResolveCount] = useState(0);
  const [purchasesTicket, setPurchasesTicket] = useState([]);
  const [resolveTicket, setResolveTicket] = useState([]);
  const [ticketsData, setTicketsData] = useState([]);


  useEffect(() => {
    const fetchTickets = async () => {
      const res = await fetch('/tickets.json');
      const data = await res.json();
      setTicketsData(data);
    };
    fetchTickets();
  }, []);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000}></ToastContainer>
      <Navbar />
      <div className='bg-gray-100'>
        <Hero inproggesCount={inproggesCount} resolveCount={resolveCount} />
      </div>
      <div className='bg-gray-100'>
        <CustomerTickets ticketsData={ticketsData} setTicketsData={setTicketsData} resolveCount={resolveCount} setResolveCount={setResolveCount} purchasesTicket={purchasesTicket} setPurchasesTicket={setPurchasesTicket} setInproggesCount={setInproggesCount} inproggesCount={inproggesCount} resolveTicket={resolveTicket}
          setResolveTicket={setResolveTicket}
        />
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
