import React, { useEffect, useState } from "react";
import API from "../utils/api";

export default function Health() {
    const [health, setHealth] = useState(null);
    const [loading, setLoading] = useState(true);
    const [latency, setLatency] = useState(null);
    const [error, setError] = useState(null);

    const checkHealth = async () => {
        setLoading(true);
        setError(null);

        try {
            const start = performance.now();
            const res = await API.get("/healthz");
            const end = performance.now();

            setLatency(Math.round(end - start));
            setHealth(res.data);
        } catch (err) {
            console.error(err);
            setError("Backend is not reachable.");
        }
        setLoading(false);
    };

    useEffect(() => {
        checkHealth();
    }, []);

    return (
        <div className="bg-white p-6 shadow rounded-lg max-w-xl mx-auto">
            <h2 className="text-xl font-semibold mb-4">System Health</h2>

            {loading && (
                <div className="text-gray-600">Checking system health...</div>
            )}

            {error && (
                <div className="text-red-600 font-medium">
                    {error}
                </div>
            )}

            {health && !loading && !error && (
                <div className="space-y-3">
                    <div className="flex justify-between">
                        <span className="font-medium">Status:</span>
                        <span className="text-green-600 font-semibold">Healthy ✓</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">API Version:</span>
                        <span>{health.version}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Latency:</span>
                        <span>{latency} ms</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">MongoDB:</span>
                        <span className="text-blue-600">{health.db || "OK"}</span>
                    </div>
                </div>
            )}

            <button
                onClick={checkHealth}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Refresh
            </button>
        </div>
    );
}
