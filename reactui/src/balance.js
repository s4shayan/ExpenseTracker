import React,{Component} from "react";

export class Balance extends Component{


    constructor(props){
        super(props);
        this.state={
            incomes:[],
            expenses:[],
            netBalance:0.00,
            id:"",
            description:"",
            amount:"",
            date:"",
            types:"",
            modalTitle:"",
            editType: '',
            incomeFilter: '', // Add this
            expenseFilter: '',
            expenseAll:[],

        }
    }

    // filterfn(type) {
    //     if (type === 'income') {
    //         const filterValue = this.state.incomeFilter.toLowerCase();
    //         const filteredData = this.state.expenseAll.filter(el =>
    //             el.description.toLowerCase().includes(filterValue)
    //         );
    //         this.setState({ incomes: filteredData });
    //     } else if (type === 'expense') {
    //         const filterValue = this.state.expenseFilter.toLowerCase();
    //         const filteredData = this.state.expenseAll.filter(el =>
    //             el.description.toLowerCase().includes(filterValue)
    //         );
    //         this.setState({ expenses: filteredData });
    //     }
    // }
    


    refreshList() {
        fetch('http://127.0.0.1:8000/Balance', {
            method: 'GET'
        })
        .then(response => response.json())
        .then(data => {
            this.setState({
                incomes: data.incomes,   // Set the incomes from the fetched data
                expenses: data.expense,  // Set the expenses from the fetched data
                netBalance: data['Net-Balance'].net_balance // Optionally set the net balance
            });
        })
        .catch(error => console.error('Error fetching data:', error));
    }

    componentDidMount(){
        this.refreshList();

    }

    addClick() {
        this.setState({
            id: 0,
            description: "",
            amount: "",
            date: "",
            types: "",
            modalTitle:"ADD RECORD",

        });
    }

    editClick(bal) {
        this.setState({
            id:bal.id,
            description: bal.description,
            amount: bal.amount,
            date: bal.date,
            modalTitle:"EDIT RECORD",
            editType: 'income',
        });
    }

    editClick2(exp) {
        this.setState({
            id:exp.id,
            description: exp.description,
            amount: exp.amount,
            date: exp.date,
            modalTitle:"EDIT RECORD",
            editType: 'expense'
        });
    }
    

    change_description=(e)=>{
        this.setState({description:e.target.value})
    }

    change_amount=(e)=>{
        this.setState({amount:e.target.value})
    }
    change_date=(e)=>{
        this.setState({date:e.target.value})
    }
    change_types=(e)=>{
        this.setState({types:e.target.value})
    }
    // change_incomeFilter = (e) => {
    //     this.setState({ incomeFilter: e.target.value }, () => {
    //         this.filterfn('income');
    //     });
    // }
    
    // change_expenseFilter = (e) => {
    //     this.setState({ expenseFilter: e.target.value }, () => {
    //         this.filterfn('expense');
    //     });
    // }
    
   

    addRecord(){
        fetch('http://127.0.0.1:8000/Balance', {
            method: 'POST',
            headers:{
                'Accept':'application/json',
                'Content-Type':'application/json'
            },
            body:JSON.stringify(
                {
                    description:this.state.description,
                    amount:this.state.amount,
                    date:this.state.date,
                    types:this.state.types,
                }
            )
        })
        .then(res=>{
            if(!res.ok){
                throw new Error('Error:'+res.statusText)
            }
            return res.json();
        })
        .then((result)=>{
            alert('Record Added Succesfully');
            this.refreshList()
        })
        .catch((error)=>{
            alert(error.message);
        })
    }

    updateIncome() {
        
            // type = 'income';
    
        fetch('http://127.0.0.1:8000/Balance', {
            method: 'PUT',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: this.state.id,
                description: this.state.description,
                amount: this.state.amount,
                date: this.state.date,
                types: 'income', // Set the type conditionally
            })
        })
        .then(res => {
            if (!res.ok) {
                throw new Error('Error: ' + res.statusText);
            }
            return res.json();
        })
        .then((result) => {
            alert('Record Updated Successfully');
            this.refreshList();
        })
        .catch((error) => {
            alert(error.message);
        });
    }

    updateExpense() {
        
        // type = 'expense';

    fetch('http://127.0.0.1:8000/Balance', {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: this.state.id,
            description: this.state.description,
            amount: this.state.amount,
            date: this.state.date,
            types: 'expense', // Set the type conditionally
        })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error('Error: ' + res.statusText);
        }
        return res.json();
    })
    .then((result) => {
        alert('Record Updated Successfully');
        this.refreshList();
    })
    .catch((error) => {
        alert(error.message);
    });
}
    

deleteRecord(id,types) {
    if(window.confirm('Are you sure to delete?'))
    {
        fetch(`http://127.0.0.1:8000/Balance/delete/${id}/${types}`, {
    
    
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
        })
        .then((result) => {
            alert('Record Deleted Successfully');
            this.refreshList();
        })
        .catch((error) => {
            alert(error.message);
        });
        }     
    }
        
    
    
    
    

render() {
    const {
        id,
        incomes,
        expenses,
        netBalance,
        modalTitle,
        editType // New state variable
    } = this.state;

    return (
        <div style={{ position: 'relative' }}>
            <h3 style={{ display: 'inline-block' }}>BALANCE SHEET</h3>
            <div>
                <button type="button"
                    className="btn btn-primary m-1 float-start"
                    data-bs-toggle="modal"
                    data-bs-target="#BalanceModal"
                    onClick={() => this.addClick()}
                >
                    ADD RECORD
                </button>
                {/* <div className="input-group mb-1">
                    <span className="input-group-text mb-1">Search</span>
                    <input type="text"
                    className="form-control"
                    placeholder="Enter Description"
                    onChange={this.change_incomeFilter}/>
                    
                </div> */}
            </div>
            <div style={{ position: 'absolute', top: 0, right: 0, marginTop: '30px', marginRight: '20px' }}>
                <div style={{
                    border: '2px solid #007bff',
                    borderRadius: '8px',
                    padding: '10px 20px',
                    backgroundColor: '#f8f9fa',
                    color: '#007bff',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    minWidth: '120px'
                }}>
                    Net Balance: ${netBalance}
                </div>
            </div>

            {/* Incomes Table */}
            <h4 style={{ marginTop: '60px', marginBottom: '20px' }}>Incomes</h4>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Options</th>
                    </tr>
                </thead>
                <tbody>
                    {incomes && incomes.length > 0 ? (
                        incomes.map(income => (
                            <tr key={`income-${income.id}`}>
                                <td>{income.id}</td>
                                <td>{income.description}</td>
                                <td>{income.amount}</td>
                                <td>{income.date}</td>
                                <td>
                                    <button type="button" className="btn btn-primary m-1"
                                        data-bs-toggle="modal"
                                        data-bs-target="#BalanceModal"
                                        onClick={() => this.editClick(income)}>
                                        EDIT
                                    </button>

                                    <button type="button" className="btn btn-primary m-1"
                                        onClick={() => this.deleteRecord(income.id,'income')}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No income data available</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Expenses Table */}
            <h4>Expenses</h4>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Options</th>
                    </tr>
                </thead>
                <tbody>
                    {expenses && expenses.length > 0 ? (
                        expenses.map(expense => (
                            <tr key={`expense-${expense.id}`}>
                                <td>{expense.id}</td>
                                <td>{expense.description}</td>
                                <td>{expense.amount}</td>
                                <td>{expense.date}</td>
                                <td>
                                    <button type="button" className="btn btn-primary m-1"
                                        data-bs-toggle="modal"
                                        data-bs-target="#BalanceModal"
                                        onClick={() => this.editClick2(expense)}>
                                        EDIT
                                    </button>
                                    
                                    <button type="button" className="btn btn-primary m-1"
                                        onClick={() => this.deleteRecord(expense.id,'expense')}>
                                        Delete
                                    </button>
                                    
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No expense data available</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Modal */}
            <div className="modal fade" id="BalanceModal" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">{modalTitle}</h4>
                            <button className="btn-close"
                                type="button"
                                aria-label="Close"
                                data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <div className="d-flex-row bd-highlight mb-3">
                                <div className="p-2 w-3 bd-highlight">
                                    <div className="input-group mb-2">
                                        <span className="input-group-text">
                                            Description
                                        </span>
                                        <input type="text"
                                            className="form-control"
                                            value={this.state.description}
                                            onChange={this.change_description} />
                                    </div>
                                    <div className="input-group mb-2">
                                        <span className="input-group-text">
                                            amount
                                        </span>
                                        <input type="text"
                                            className="form-control"
                                            value={this.state.amount}
                                            onChange={this.change_amount} />
                                    </div>
                                    <div className="input-group mb-2">
                                        <span className="input-group-text">
                                            date
                                        </span>
                                        <input type="date"
                                            className="form-control"
                                            value={this.state.date}
                                            onChange={this.change_date} />
                                    </div>
                                    {modalTitle === "ADD RECORD" && (
                                        <div className="input-group mb-2">
                                            <span className="input-group-text">
                                                Types
                                            </span>
                                            <input type="text"
                                                className="form-control"
                                                value={this.state.types}
                                                onChange={this.change_types} />
                                        </div>
                                    )}
                                </div>
                            </div>
                            {id === 0 ? (
                                <button type="button"
                                    className="btn btn-primary float-start"
                                    data-bs-dismiss="modal"
                                    onClick={() => this.addRecord()}>
                                    Create
                                </button>
                            ) : (
                                <button type="button"
                                    className="btn btn-primary float-start"
                                    data-bs-dismiss="modal"
                                    onClick={() => this.state.editType === 'income' ? this.updateIncome() : this.updateExpense()}>
                                    Update
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


}