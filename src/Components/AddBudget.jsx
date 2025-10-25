import { useEffect, useRef, useState } from "react";
function AddBudget({ onClose, onAddBudget }) {
    const [amount, setAmount] = useState("");
    let handleSubmit = (e) => {
        e.preventDefault();
        if (!amount || Number(amount) <= 0) {
            alert("Please Enter Valid Number.");
            return;
        }
        alert("Budget Added Successfully");
        
        onAddBudget(amount);
        setAmount("");
        onClose();

    };
    const inputRef = useRef(null);
    useEffect(() => {
        inputRef.current.focus(); 
    }, []);


    return (
        <div className="budget-modal">
            <div className="budget-content">
                <p className="title">Add Budget</p>
                <div className="close-icon">
                    <i className="fa-solid fa-xmark close-icon" onClick={onClose}></i>
                </div>

            </div>
            <form onSubmit={handleSubmit}>
                <label>Amount <span>*</span></label>
                <input type="number"
                    ref={inputRef}
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required />
                <button type="submit" onClick={handleSubmit}>Submit</button>
            </form>

        </div>
    );
};
export default AddBudget;