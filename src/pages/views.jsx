import React, { useState, useEffect } from 'react';
import firebaseDB from '../firebase';
import './views.css';
import { useParams, Link } from 'react-router-dom';

const Views = () => {
    const [user, setUser] = useState({});
    const { id } = useParams();

    useEffect(() => {
        firebaseDB.child(`students/${id}`).on("value", (snapshot) => {
            if (snapshot.val() !== null) {
                setUser({ ...snapshot.val() });
            } else {
                setUser({});
            }
        });
        return () => {
            setUser({});
        };
    }, [id]);

    return (
        <div style={{ marginTop: "150px" }}>
            <div className="card">
                <div className="card-header">
                    <p>Student Details</p>
                </div>
                <div className="container">
                    <strong>ID: </strong>
                    <span>{id}</span>
                    <br />
                    <br />
                    <strong>Name: </strong>
                    <span>{user.name}</span>
                    <br />
                    <br />
                    <strong>Email: </strong>
                    <span>{user.email}</span>
                    <br />
                    <br />
                    <strong>Contact: </strong>
                    <span>{user.contact}</span>
                    <br />
                    <br />
                    <strong>Fees: </strong>
                    <span>{user.fees}</span>
                    <br />
                    <br />
                    <strong>Status: </strong>
                    <span>{user.status}</span>
                    <br />
                    <br />
                    <div style={{ textAlign: "center" }}>
                        <Link to="/">
                            <button className="btn btn-edit">Go Back</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Views;
