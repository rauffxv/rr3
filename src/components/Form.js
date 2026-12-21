
import React, { useState } from 'react'

export default function Form({ onSubmitStudent }) {

    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [age, setAge] = useState("");
    const [group, setGroup] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmitStudent({
            name,
            surname,
            age,
            group,
            email
        });
    }

    return (
        <div className="form-container">
            <h1>Student Form</h1>

            <form onSubmit={handleSubmit}>

                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    placeholder="Surname"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                />

                <input
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <input
                    placeholder="Group"
                    value={group}
                    onChange={(e) => setGroup(e.target.value)}
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button type="submit">Submit</button>

            </form>
        </div>
    )
}
