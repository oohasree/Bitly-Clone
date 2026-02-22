import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/api";

export default function Stats() {
    const { code } = useParams();
    const [link, setLink] = useState(null);

    useEffect(() => {
        API.get(`/links/${code}`)
            .then((res) => setLink(res.data))
            .catch(() => setLink(null));
    }, [code]);

    if (!link) return <div>Link not found</div>;

    return (
        <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold mb-2">{link.code}</h2>
            <p className="mb-2">
                Target:{" "}
                <a href={link.target} className="text-blue-600" target="_blank">
                    {link.target}
                </a>
            </p>
            <p>Clicks: {link.clicks}</p>
            <p>
                Last clicked:{" "}
                {link.lastClicked
                    ? new Date(link.lastClicked).toLocaleString()
                    : "-"}
            </p>
            <p>Created: {new Date(link.createdAt).toLocaleString()}</p>
        </div>
    );
}
