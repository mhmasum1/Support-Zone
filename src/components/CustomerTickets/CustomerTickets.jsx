import Tickets from "../Tickets/Tickets";
import { toast } from "react-toastify";

const CustomerTickets = ({ ticketsData, setTicketsData, inproggesCount, setInproggesCount, purchasesTicket, setPurchasesTicket, resolveCount, setResolveCount, resolveTicket, setResolveTicket
}) => {

    const handleComplete = (id) => {
        toast.success("Complete!");
        const completeTicket = purchasesTicket.find(task => task.id === id);
        setPurchasesTicket(purchasesTicket.filter(task => task.id !== id));
        setResolveTicket([...resolveTicket, completeTicket]);
        setTicketsData(ticketsData.filter(ticket => ticket.id !== id));
        setResolveCount(resolveCount + 1);
        setInproggesCount(inproggesCount - 1);
    };

    return (
        <div className="max-w-[1440px] mx-auto pt-10 grid grid-cols-1 md:grid-cols-3 gap-2 pb-10  bg-gray-100">
            <div className="md:col-span-2 space-y-6">
                <h2 className="text-2xl pl-4 font-bold mb-5 text-center md:text-left">Customer Tickets</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {ticketsData.map(ticket => (
                        <Tickets
                            key={ticket.id}
                            ticket={ticket}
                            setInproggesCount={setInproggesCount}
                            inproggesCount={inproggesCount}
                            purchasesTicket={purchasesTicket}
                            setPurchasesTicket={setPurchasesTicket}
                            resolveCount={resolveCount}
                            setResolveCount={setResolveCount}
                        >
                        </Tickets>
                    ))}
                </div>
            </div>

            <div className="md:col-span-1 mt-10 md:mt-0">
                <div>
                    <h2 className="text-2xl font-bold mb-4 pl-4 text-center md:text-left">Task Status</h2>
                    <div className="space-y-4 p-3">
                        {purchasesTicket.length === 0 ? (
                            <p className="text-gray-500 font-medium">Select a ticket to add to Task Status</p>
                        ) : (
                            purchasesTicket.map((clickingTicket, index) => (
                                <div key={index} className="p-4 rounded-xl shadow-md bg-white">
                                    <h3 className="font-medium">{clickingTicket.title}</h3>
                                    <button
                                        onClick={() => handleComplete(clickingTicket.id)}
                                        className="bg-[#2fe426] text-white w-full rounded-2xl py-2 mt-1.5"
                                    >
                                        Complete
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="md:col-span-1 mt-10 md:mt-0">
                    <h2 className="text-2xl font-bold mb-4 pl-4 text-center md:text-left">Resolved</h2>
                    <div className="space-y-4 p-3">
                        {resolveTicket.length === 0 ? (
                            <p className="font-medium text-gray-500">No resolved tasks yet.</p>
                        ) : (
                            resolveTicket.map((solvedTicket, index) => (
                                <div key={index} className="p-4 rounded-xl shadow-md bg-white">
                                    <h3 className="font-medium">{solvedTicket.title}</h3>
                                    <div className="flex justify-between items-center mt-3">
                                        <div className="flex items-center space-x-2 text-green-600">
                                            <span className="text-sm">✔</span>
                                            <span className="font-medium">Complete</span>
                                        </div>
                                        <span className="text-gray-500 text-sm">
                                            Click to Remove
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerTickets;
