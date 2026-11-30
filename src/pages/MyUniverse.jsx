import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import useSession from '../hooks/useSession'
import { getMyProfile } from '../services/universe'

// /app sends you to your own /u/username
export default function MyUniverse() {
  const { session } = useSession()
  const userId = session?.user?.id
  const [username, setUsername] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!userId) return
    getMyProfile(userId)
      .then((p) => (p ? setUsername(p.username) : setFailed(true)))
      .catch((e) => {
        console.error(e)
        setFailed(true)
      })
  }, [userId])

  if (failed) return <p className="center">We could not find your profile. Run step 6 of multiuser.sql.</p>
  if (!username) return <p className="center">loading…</p>
  return <Navigate to={`/u/${username}`} replace />
}
