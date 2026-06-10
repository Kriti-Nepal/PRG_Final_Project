import React, { useState, useEffect } from "react";

import {
    FaWallet,
    FaMoneyBillWave,
    FaArrowDown,
    FaPiggyBank,
    FaRobot,
    FaSignOutAlt,
    FaPlus,
    FaUserCircle,
    FaChartPie
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";


function Dashboard() {


    const navigate = useNavigate();


    const user = JSON.parse(
        localStorage.getItem("user")
    );


    const [transactions, setTransactions] = useState([]);

    const [title, setTitle] = useState("");

    const [amount, setAmount] = useState("");

    const [category, setCategory] = useState("");

    const [type, setType] = useState("expense");


    const [chatMessage, setChatMessage] = useState("");

    const [chatReply, setChatReply] = useState("");


    // Load user transactions

    useEffect(() => {

        loadTransactions();

    }, []);


    async function loadTransactions() {


        try {


            const response = await fetch(
                `http://127.0.0.1:8000/transactions/${user.user_id}`
            );


            const data = await response.json();


            setTransactions(data);


        } catch(error) {


            console.log(
                "Could not load transactions"
            );

        }

    }



    // Add new transaction


    async function addTransaction(e) {


        e.preventDefault();


        const response = await fetch(
            `http://127.0.0.1:8000/transactions/${user.user_id}`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },


                body: JSON.stringify({

                    title,

                    amount: Number(amount),

                    category,

                    type

                })

            }
        );


        if(response.ok) {


            setTitle("");

            setAmount("");

            setCategory("");

            setType("expense");


            loadTransactions();

        }

    }



    // AI Assistant


    async function askAI() {


        if(!chatMessage)
        return;


        const response = await fetch(
            "http://127.0.0.1:8000/chat",
            {

                method:"POST",


                headers:{
                    "Content-Type":
                    "application/json"
                },


                body: JSON.stringify({

                    message: chatMessage

                })

            }

        );


        const data = await response.json();


        setChatReply(
            data.reply
        );

        setChatMessage("");

    }



    // Calculate finance data


    const income =
        transactions
        .filter(t =>
            t.type === "income"
        )
        .reduce(
            (sum, item) =>
            sum + item.amount,
            0
        );



    const expense =
        transactions
        .filter(t =>
            t.type === "expense"
        )
        .reduce(
            (sum, item)=>
            sum + item.amount,
            0
        );


    const savings =
        income - expense;


    function logout() {


        localStorage.removeItem(
            "user"
        );


        navigate("/");

    }



    return (


<div className="dashboard">


{/* SIDEBAR */}


<div className="sidebar">


<h1 className="brand">

    FinWise

</h1>


<div className="profile">


<FaUserCircle />


<h3>

    {user.name}

</h3>


<p>

    Smart Investor

</p>


</div>


<nav>


<button>

<FaChartPie />

Dashboard

</button>


<button>

<FaWallet />

Transactions

</button>


<button>

<FaRobot />

AI Advisor

</button>


</nav>


<button
className="logout-btn"
onClick={logout}
>


<FaSignOutAlt />

Logout


</button>


</div>


{/* MAIN CONTENT */}

<div className="main-content">


<div className="top-header">


<h2>
    Welcome back, {user.name} 👋
</h2>

<p>
    Here is your financial overview today
</p>

</div>


{/* FINANCE CARDS */}

<div className="cards">


<div className="card balance">

    <FaWallet />

    <h3>Total Balance</h3>

    <h2>
        ${savings.toFixed(2)}
    </h2>

</div>



<div className="card income">

    <FaMoneyBillWave />

    <h3>Income</h3>

    <h2>
        ${income.toFixed(2)}
    </h2>

</div>



<div className="card expense">

    <FaArrowDown />

    <h3>Expenses</h3>

    <h2>
        ${expense.toFixed(2)}
    </h2>

</div>


</div>



<div className="dashboard-grid">


{/* LEFT COLUMN */}

<div>


{/* ADD TRANSACTION */}

<div className="panel">


<h3>

<FaPlus />

 Add Transaction

</h3>


<form
onSubmit={addTransaction}
className="transaction-form"
>


<input
type="text"
placeholder="Transaction title"
value={title}
onChange={(e)=>
setTitle(e.target.value)
}
required
/>


<input
type="number"
placeholder="Amount"
value={amount}
onChange={(e)=>
setAmount(e.target.value)
}
required
/>


<input
type="text"
placeholder="Category"
value={category}
onChange={(e)=>
setCategory(e.target.value)
}
required
/>


<select
value={type}
onChange={(e)=>
setType(e.target.value)
}
>


<option value="expense">
Expense
</option>


<option value="income">
Income
</option>


</select>



<button type="submit">

Add Transaction

</button>


</form>


</div>



{/* TRANSACTION HISTORY */}


<div className="panel">


<h3>

Recent Transactions

</h3>


{
transactions.length === 0 ? (

<p>
No transactions yet
</p>

) : (

transactions
.slice()
.reverse()
.map((item)=>(
    
    
<div
className="transaction-item"
key={item.id}
>


<div>


<strong>
{item.title}
</strong>


<p>
{item.category}
</p>


</div>


<h4
className={
item.type === "income"
?
"positive"
:
"negative"
}
>


{
item.type === "income"
?
"+"
:
"-"
}

${item.amount}


</h4>


</div>


))

)


}


</div>


</div>




{/* RIGHT COLUMN */}


<div>


{/* AI ASSISTANT */}


<div className="panel ai-panel">


<h3>

<FaRobot />

 FinWise AI Assistant


</h3>


<p>

Ask about savings, expenses, or investments.

</p>


<textarea
placeholder="Ask FinWise AI..."
value={chatMessage}
onChange={(e)=>
setChatMessage(e.target.value)
}
/>


<button
onClick={askAI}
>

Ask AI

</button>


{
chatReply &&


<div className="ai-response">


🤖 {chatReply}


</div>


}


</div>


</div>


</div>



</div>


</div>


);


}


export default Dashboard;