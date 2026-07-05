import React from 'react'
import "./About.css";

export default function About({ mode }) {

    const myStyle = {
        color: mode === "dark" ? "white" : "#042743",
        backgroundColor: mode === "dark" ? "rgb(36 74 104)" : "white",
    };

    return (
        <div className='container py-4' style={myStyle}>
            <h1 className='text-center mb-3'>About TextUtils</h1>
            <p className="text-center mb-5">
                <strong>Simple. Fast. Efficient Text Editing.</strong>
            </p>

            <div className="card shadow-sm mb-4" style={myStyle}>
                <div className="card-body">
                    <h3>What is TextUtils?</h3>
                    <p>TextUtils is a React-based web application that helps users analyze and transform text quickly. It provides useful text 
                    utilities like uppercase conversion, word counting, removing extra spaces, and much more.</p>
                </div>
            </div>

            <div className="card shadow-sm mb-4" style={myStyle}>
                <div className="card-body">
                    <h3>Features</h3>
                    <div className="row">
                        <div className="col-md-6">
                            <ul>
                                <li>Convert to Uppercase</li>
                                <li>Convert to Lowercase</li>
                                <li>Capitalize Each Word</li>
                                <li>Copy Text</li>

                                <li>Remove Extra Spaces</li>
                                <li>Word & Character Counter</li>
                                <li>Reading Time</li>
                                <li>Dark Mode</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
