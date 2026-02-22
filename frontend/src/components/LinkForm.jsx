import React, { useState } from 'react'
import API from '../utils/api'


export default function LinkForm({ onSuccess }) {
    const [target, setTarget] = useState('')
    const [code, setCode] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)


    const submit = async (e) => {
        e.preventDefault();
        setError(null); setSuccess(null); setLoading(true)
        try {
            await API.post('/links', { target, code: code || undefined })
            setSuccess('Link created')
            setTarget(''); setCode('')
            onSuccess && onSuccess()
        } catch (err) {
            setError(err.response?.data?.error || 'Failed')
        }
        setLoading(false)
    }


    return (
        <form onSubmit={submit} className='bg-white p-4 rounded shadow'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
                <input value={target} onChange={e => setTarget(e.target.value)} placeholder='https://example.com/long-url' className='col-span-2 p-2 border rounded' />
                <input value={code} onChange={e => setCode(e.target.value)} placeholder='optional code (6-8 chars)' className='p-2 border rounded' />
            </div>
            <div className='mt-3 flex items-center gap-3'>
                <button disabled={loading} className='px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50'>Create</button>
                {loading && <span>Creating...</span>}
                {error && <div className='text-red-600'>{error}</div>}
                {success && <div className='text-green-600'>{success}</div>}
            </div>
        </form>
    )
}