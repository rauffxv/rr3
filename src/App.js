
import React, { useState } from 'react'
import Form from './components/Form'
import Info from './components/Info'
import './App.css'

export default function App() {

    const [student, setStudent] = useState(null);

    const handleSubmitStudent = (data) => {
        setStudent(data);
    }

    return (
        <div className="App">

            <Form onSubmitStudent={handleSubmitStudent} />

            <Info student={student} />

        </div>
    )
}
