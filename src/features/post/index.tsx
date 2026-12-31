import { useAuth } from '../../context/AuthContext'

const Post = () => {
  const { logout } = useAuth();
  
  return (
    <div>
        <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Post