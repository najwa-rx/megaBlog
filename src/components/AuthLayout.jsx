import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function Protected({ children, authentication = true }) {
    const navigate = useNavigate()
    const authStatus = useSelector(state => state.auth.status)
    const isLoading = authStatus === undefined || authStatus === null

    useEffect(() => {
        if (isLoading) return

        if (authentication && authStatus !== authentication) {
            navigate('/login')
        } else if (!authentication && authStatus !== authentication) {
            navigate('/')
        }
    }, [authStatus, navigate, authentication, isLoading])

    if (isLoading) {
        return <h1>Loading...</h1>
    }

    return <>{children}</>
}
