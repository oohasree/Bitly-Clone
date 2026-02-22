import React from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";

export default function LinksTable({ links, loading, onDelete }) {
    const remove = async (code) => {
        const ok = window.confirm("Are you sure you want to delete this link?");
        if (!ok) return;

        try {
            await API.delete(`/links/${code}`);
            onDelete && onDelete();
        } catch (err) {
            console.error("Delete failed", err);
            alert("Failed to delete link");
        }
    };

    if (loading) return <div className="p-4 bg-white rounded shadow">Loading...</div>;

    if (!links || links.length === 0)
        return <div className="p-4 bg-white rounded shadow">No links created yet</div>;

    return (
        <div className="bg-white rounded shadow overflow-auto">
            <table className="w-full text-left">
                <thead className="border-b bg-gray-100">
                    <tr>
                        <th className="p-2">Code</th>
                        <th className="p-2">Target URL</th>
                        <th className="p-2">Clicks</th>
                        <th className="p-2">Last Clicked</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {links.map((link) => (
                        <tr key={link.code} className="border-b hover:bg-gray-50">
                            <td className="p-2 font-medium text-blue-600">
                                <Link to={`/code/${link.code}`}>{link.code}</Link>
                            </td>

                            <td className="p-2 max-w-lg truncate">
                                <a
                                    href={link.target}
                                    className="text-gray-700 hover:text-blue-600"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {link.target}
                                </a>
                            </td>

                            <td className="p-2">{link.clicks}</td>

                            <td className="p-2">
                                {link.lastClicked
                                    ? new Date(link.lastClicked).toLocaleString()
                                    : "-"}
                            </td>

                            <td className="p-2 flex gap-3">
                                <a
                                    className="text-sm text-green-700"
                                    href={`${import.meta.env.VITE_BASE_URL || "http://localhost:4000"}/${link.code}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Open
                                </a>

                                <button
                                    className="text-sm text-red-600 hover:underline"
                                    onClick={() => remove(link.code)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
