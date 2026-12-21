
import React from 'react'

export default function Info({ student }) {

    return (
        <div className="info-container">

            {student && (
                <>
                    <h1>Student registered</h1>

                    <p>Name: {student.name}</p>
                    <p>Surname: {student.surname}</p>
                    <p>Age: {student.age}</p>
                    <p>Group: {student.group}</p>
                    <p>Email: {student.email}</p>
                </>
            )}

        </div>
    )
}
