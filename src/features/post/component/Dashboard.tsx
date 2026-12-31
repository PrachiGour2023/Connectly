
interface User {
    id: number;
    isAdmin?: boolean;
    name: string;
}

const Dashboard = ({ user }: { user: User }) => {
    return (
        <div>
            <h2>User Profile</h2>
            {user.isAdmin && <button>Edit</button>}
            <div>
                <strong>Name: </strong>{user.name}
            </div>
        </div>
    )
}

export default Dashboard;