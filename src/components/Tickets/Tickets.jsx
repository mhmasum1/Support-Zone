import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarDays, faCircle } from '@fortawesome/free-solid-svg-icons';
import { toast } from "react-toastify";

const Tickets = ({ ticket, inproggesCount, setInproggesCount, purchasesTicket, setPurchasesTicket }) => {
    const clickTicket = () => {
        toast.success("Ticket marked as In Progress!");
        setInproggesCount(inproggesCount + 1);
        setPurchasesTicket([...purchasesTicket, ticket]);
    }

    return (
        <div className="max-w-[1440px] mx-auto mt-3 p-3">
            <div
                onClick={clickTicket}
                className="p-5 rounded-xl shadow-md bg-white min-h-[150px] flex flex-col justify-between cursor-pointer hover:shadow-lg transition"
            >
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">
                        {ticket.title}
                    </h3>

                    <div
                        className={`flex items-center space-x-2 rounded-2xl p-3 border-none 
                            ${ticket.status === "Open" ? "bg-green-200" : "bg-yellow-200"}`}
                    >
                        <FontAwesomeIcon
                            icon={faCircle}
                            className={`text-xl ${ticket.status === "Open" ? "text-green-500" : "text-yellow-500"
                                }`}
                        />
                        <p
                            className={`font-medium ${ticket.status === "Open" ? "text-green-500" : "text-yellow-500"
                                }`}
                        >
                            {ticket.status}
                        </p>
                    </div>
                </div>

                <p className="text-gray-700 mb-4">{ticket.description}</p>
                <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
                    <div className="space-x-4 flex items-center">
                        <p className="font-medium">#{ticket.id}</p>
                        <p className="font-bold text-red-500">{ticket.priority}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <p className="font-medium">{ticket.customer}</p>
                        <div className="flex items-center space-x-1">
                            <FontAwesomeIcon
                                icon={faCalendarDays}
                                className="text-blue-500 text-base"
                            />
                            <p>{ticket.createdAt}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Tickets;
