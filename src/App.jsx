import React from "react";
import Calendar from "./components/Calendar/Calendar";

function App() {
    return (
        <div style={{ padding: 40 }}>
            <h1>  React Calendar</h1>
            <Calendar date="2022-10-03" />
        </div>
    );
}

export default App;
