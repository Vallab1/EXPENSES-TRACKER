function AddBudget ({AddBudget, onChange, onClose, onSubmit })
{
    return(
        <div className="budget-modal">
            <div className="budget-content">
                <p className="title">Add Budget</p>
                <div className="close-icon">
                    <i className="fa-solid fa-xmark close-icon" onClick={onClose}></i>
                </div>
                
            </div>
            <form action={onSubmit}>
                <label>Amount<span>*</span></label>
                <input type="number"
                placeholder="Amount" 
                value={AddBudget}
                onChange={onChange} 
                required/>
                <button type="submit">Add Budget</button>
            </form>

        </div>
    );
};
export default AddBudget;