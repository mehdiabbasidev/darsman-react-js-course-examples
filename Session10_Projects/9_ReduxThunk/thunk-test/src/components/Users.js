import React, { useEffect } from 'react'
import fetchUsers from '../redux/users/usersActions'
import { connect } from 'react-redux'

const Users = ({ loading, users, errorMessage, fetchUsers }) => {
    useEffect(() => {
        fetchUsers();
    }, []);

    if (loading) {
        return <h2>Loading....</h2>
    }

    if (errorMessage) {
        return <p>Error : {errorMessage}</p>
    }

    return (
        <div>
            <h1>User List</h1>
            <hr />
            <ul>
                {
                    users.map(user => (
                        <li key={user.id}>
                            {user.name}
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}


const mapStateToProps = state => (
    {
        loading: state.loading,
        users: state.users,
        errorMessage: state.errorMessage
    }
)


export default connect(mapStateToProps, { fetchUsers })(Users)