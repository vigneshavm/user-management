import { Trash2, MapPin, Building2 } from 'lucide-react';

const UserRow = ({ user, onDelete, showDelete = true }) => {
  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  return (
    <tr className="fade-in">
      <td>
        <div className="d-flex align-items-center">
          <div className="user-avatar me-3">
            {getInitials(user.firstName, user.lastName)}
          </div>
          <div>
            <div className="fw-bold text-dark">
              {user.firstName} {user.lastName}
            </div>
            <div className="text-muted small">
              {user.email}
            </div>
            {user.isLocal && (
              <span className="badge bg-warning text-dark small">Local User</span>
            )}
          </div>
        </div>
      </td>
      <td>
        <div>
          <div className="fw-semibold d-flex align-items-center">
            <Building2 size={16} className="me-1 text-muted" />
            {user.company?.name || 'N/A'}
          </div>
          <span className="badge badge-role">
            {user.company?.title || user.role || 'N/A'}
          </span>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center">
          <MapPin size={16} className="me-1 text-muted" />
          <span>{user.address?.country || 'N/A'}</span>
        </div>
      </td>
      <td>
        {showDelete && (
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(user.id)}
            title="Delete user"
          >
            <Trash2 size={16} />
          </button>
        )}
      </td>
    </tr>
  );
};

export default UserRow;