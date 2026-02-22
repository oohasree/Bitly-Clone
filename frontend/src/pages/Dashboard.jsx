import React, { useEffect, useState } from 'react'
import API from '../utils/api'
import LinkForm from '../components/LinkForm'
import LinksTable from '../components/LinksTable'


export default function Dashboard() {
    const [links, setLinks] = useState([])
    const [loading, setLoading] = useState(false)


    const fetchLinks = async () => {
        setLoading(true)
        try {
            const res = await API.get('/links')
            setLinks(res.data)
        } catch (e) { console.error(e) }
        setLoading(false)
    }


    useEffect(() => { fetchLinks() }, [])


    return (
        <div>
            <h1 className='text-2xl font-semibold mb-4'>Dashboard</h1>
            <LinkForm onSuccess={fetchLinks} />
            <div className='mt-6'>
                <LinksTable links={links} loading={loading} onDelete={fetchLinks} />
            </div>
        </div>
    )
}