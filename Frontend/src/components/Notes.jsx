import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';


export default function Notes({ token }) {
    const [notes, setNotes] = useState([]);
    const [search, setSearch] = useState('');


    const fetchNotes = async () => {
        const res = await fetch(`${API_BASE_URL}/notes?search=${search}`, { headers: { Authorization: `Bearer ${token}` } });
        setNotes(await res.json());
    };


    useEffect(() => { fetchNotes(); }, [search, token]);


    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">Notes</h3>
            <input className="w-full border rounded p-2 mb-4" placeholder="Search notes..." value={search} onChange={e => setSearch(e.target.value)} />
            {notes.map(n => (
                <div key={n._id} className="border-b py-2">
                    <h4 className="font-semibold">{n.title}</h4>
                    <p className="text-gray-700">{n.content}</p>
                    <small className="text-gray-500">{n.tags.join(', ')}</small>
                </div>
            ))}
        </div>
    );
}