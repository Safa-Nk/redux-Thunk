import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from './actions/userActions';
import './App.css';

function App() {
  console.log('App rendering');
  const dispatch = useDispatch();
  const { loading, users, error } = useSelector((state) => state.user);

  console.log('State:', { loading, users, error });

  useEffect(() => {
    console.log('Dispatching fetchUsers');
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className="App">
      <h1>Redux Thunk Example</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
