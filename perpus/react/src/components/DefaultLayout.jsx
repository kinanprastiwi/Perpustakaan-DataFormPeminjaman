import { Outlet, Navigate, Link } from 'react-router-dom'
import { useStateContext } from '../contexts/ContextProvider'

function DefaultLayout() {
  const { user, token } = useStateContext()

  if (!token) {
    return <Navigate to="/login" />
  }

  return (
    <div id="defaultLayout">
      <aside>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/users">Users</Link>
        <Link to="/form-data-buku">Form Data Buku</Link>
        <Link to="/form-data-peminjaman">Form Data Peminjaman</Link>
      </aside>
      <div className="content">
        <header>
          <div>Header</div>
          <div>{user?.name}</div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}

export default DefaultLayout
