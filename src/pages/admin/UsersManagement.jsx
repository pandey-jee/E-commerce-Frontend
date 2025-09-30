import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchUsers, 
  updateUser, 
  deleteUser 
} from '../../store/slices/adminSlice';
import { Button, Card, Input, Badge, Modal, Alert } from '../../components/ui';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import socketService from '../../services/socket';
import toast from '../../utils/toast';

const UsersManagement = () => {
  const dispatch = useDispatch();
  const { users, usersLoading, usersTotalPages, usersCurrentPage } = useSelector(state => state.admin);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [page, setPage] = useState(1);

  const userRoles = [
    { value: 'user', label: 'Customer', color: 'info' },
    { value: 'admin', label: 'Admin', color: 'primary' },
    { value: 'moderator', label: 'Moderator', color: 'secondary' }
  ];

  const userStatuses = [
    { value: 'active', label: 'Active', color: 'success' },
    { value: 'inactive', label: 'Inactive', color: 'secondary' }
  ];

  useEffect(() => {
    const params = {
      page: page - 1, // Convert to 0-based pagination for backend
    };
    
    // Only add parameters if they have meaningful values
    if (searchQuery) params.search = searchQuery;
    if (selectedRole) params.role = selectedRole;
    if (selectedStatus) params.isActive = selectedStatus;
    
    dispatch(fetchUsers(params));
  }, [dispatch, page, searchQuery, selectedRole, selectedStatus]);

  // Real-time Socket.io event listeners
  useEffect(() => {
    const handleUserRegistered = (data) => {
      toast.success(`New user registered: ${data.user.firstName} ${data.user.lastName}`);
      // Refresh the users list to show the new user
      const params = { page: page - 1 };
      if (searchQuery) params.search = searchQuery;
      if (selectedRole) params.role = selectedRole;
      if (selectedStatus) params.isActive = selectedStatus;
      dispatch(fetchUsers(params));
    };

    const handleUserUpdated = (data) => {
      toast.info(`User updated: ${data.user.firstName} ${data.user.lastName}`);
      // Refresh the users list to show updated user
      const params = { page: page - 1 };
      if (searchQuery) params.search = searchQuery;
      if (selectedRole) params.role = selectedRole;
      if (selectedStatus) params.isActive = selectedStatus;
      dispatch(fetchUsers(params));
    };

    const handleUserStatusChanged = (data) => {
      toast.info(`User status changed: ${data.user.firstName} ${data.user.lastName} is now ${data.user.isActive ? 'active' : 'inactive'}`);
      // Refresh the users list to show status change
      const params = { page: page - 1 };
      if (searchQuery) params.search = searchQuery;
      if (selectedRole) params.role = selectedRole;
      if (selectedStatus) params.isActive = selectedStatus;
      dispatch(fetchUsers(params));
    };

    const handleUserDeleted = (data) => {
      toast.info(`User deleted: ${data.message}`);
      // Refresh the users list to remove deleted user
      const params = { page: page - 1 };
      if (searchQuery) params.search = searchQuery;
      if (selectedRole) params.role = selectedRole;
      if (selectedStatus) params.isActive = selectedStatus;
      dispatch(fetchUsers(params));
    };

    // Subscribe to socket events
    socketService.on('user_registered', handleUserRegistered);
    socketService.on('user_updated', handleUserUpdated);
    socketService.on('user_status_changed', handleUserStatusChanged);
    socketService.on('user_deleted', handleUserDeleted);

    // Cleanup listeners on unmount
    return () => {
      socketService.off('user_registered', handleUserRegistered);
      socketService.off('user_updated', handleUserUpdated);
      socketService.off('user_status_changed', handleUserStatusChanged);
      socketService.off('user_deleted', handleUserDeleted);
    };
  }, [dispatch, page, searchQuery, selectedRole, selectedStatus]);

  const handleRoleUpdate = (user) => {
    setSelectedUser(user);
    setNewRole(user.role);
    setShowRoleModal(true);
  };

  const handleStatusUpdate = (user) => {
    setSelectedUser(user);
    setNewStatus(user.isActive ? 'active' : 'inactive');
    setShowStatusModal(true);
  };

  const confirmRoleUpdate = async () => {
    if (!selectedUser || !newRole) return;
    
    try {
      await dispatch(updateUser({
        userId: selectedUser._id,
        role: newRole
      })).unwrap();
      
      setShowRoleModal(false);
      setSelectedUser(null);
      setNewRole('');
    } catch (error) {
      console.error('Failed to update user role:', error);
    }
  };

  const confirmStatusUpdate = async () => {
    if (!selectedUser || !newStatus) return;
    
    try {
      await dispatch(updateUser({
        userId: selectedUser._id,
        isActive: newStatus === 'active'
      })).unwrap();
      
      setShowStatusModal(false);
      setSelectedUser(null);
      setNewStatus('');
    } catch (error) {
      console.error('Failed to update user status:', error);
    }
  };

  const getRoleBadgeVariant = (role) => {
    const roleObj = userRoles.find(r => r.value === role?.toLowerCase());
    return roleObj?.color || 'secondary';
  };

  const getStatusBadgeVariant = (status) => {
    const statusObj = userStatuses.find(s => s.value === status?.toLowerCase());
    return statusObj?.color || 'secondary';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getOrdersCount = (user) => {
    return user.orderCount || 0;
  };

  const getTotalSpent = (user) => {
    return user.totalSpent || 0;
  };

  if (usersLoading && !users?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading users..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users Management</h1>
          <p className="text-gray-600">Manage user accounts and permissions</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Button variant="outline" size="sm">
            Export Users
          </Button>
          <Button variant="primary" size="sm">
            Send Newsletter
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search by name, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="">All Roles</option>
            {userRoles.map(role => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="">All Status</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
          <Button onClick={() => {
            setSearchQuery('');
            setSelectedRole('');
            setSelectedStatus('');
          }}>
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users?.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-teal-500 flex items-center justify-center">
                          <span className="text-sm font-medium text-white">
                            {user.firstName?.[0]?.toUpperCase()}{user.lastName?.[0]?.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={getRoleBadgeVariant(user.role)}>
                      {userRoles.find(r => r.value === user.role)?.label || user.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={user.isActive ? 'success' : 'secondary'}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {getOrdersCount(user)} orders
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ₹{getTotalSpent(user).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(user.createdAt)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      View
                    </Button>
                    <Button
                      onClick={() => handleRoleUpdate(user)}
                      variant="ghost"
                      size="sm"
                      className="text-green-600 hover:text-green-900"
                    >
                      Role
                    </Button>
                    <Button
                      onClick={() => handleStatusUpdate(user)}
                      variant="ghost"
                      size="sm"
                      className={user.isActive 
                        ? "text-orange-600 hover:text-orange-900" 
                        : "text-blue-600 hover:text-blue-900"
                      }
                    >
                      Status
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {usersTotalPages > 1 && (
          <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 flex justify-between">
                <Button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                  variant="outline"
                  size="sm"
                >
                  Previous
                </Button>
                <div className="flex items-center space-x-2">
                  {[...Array(usersTotalPages)].map((_, index) => (
                    <Button
                      key={index + 1}
                      onClick={() => setPage(index + 1)}
                      variant={page === index + 1 ? "primary" : "ghost"}
                      size="sm"
                    >
                      {index + 1}
                    </Button>
                  ))}
                </div>
                <Button
                  onClick={() => setPage(page + 1)}
                  disabled={page === usersTotalPages}
                  variant="outline"
                  size="sm"
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Role Update Modal */}
      <Modal
        isOpen={showRoleModal}
        onClose={() => setShowRoleModal(false)}
        title="Update User Role"
      >
        <div className="space-y-4">
          {selectedUser && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">
                {selectedUser.firstName} {selectedUser.lastName}
              </h4>
              <p className="text-sm text-gray-600">
                Email: {selectedUser.email}
              </p>
              <p className="text-sm text-gray-600">
                Current Role: <Badge variant={getRoleBadgeVariant(selectedUser.role)}>{selectedUser.role}</Badge>
              </p>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Role
            </label>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            >
              {userRoles.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>

          {newRole === 'admin' && (
            <Alert type="warning">
              Granting admin access will give this user full system privileges. Are you sure?
            </Alert>
          )}
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              onClick={() => setShowRoleModal(false)}
              variant="ghost"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmRoleUpdate}
              variant="primary"
            >
              Update Role
            </Button>
          </div>
        </div>
      </Modal>

      {/* Status Update Modal */}
      <Modal
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        title="Update User Status"
      >
        <div className="space-y-4">
          {selectedUser && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">
                {selectedUser.firstName} {selectedUser.lastName}
              </h4>
              <p className="text-sm text-gray-600">
                Email: {selectedUser.email}
              </p>
              <p className="text-sm text-gray-600">
                Current Status: <Badge variant={selectedUser.isActive ? 'success' : 'secondary'}>{selectedUser.isActive ? 'Active' : 'Inactive'}</Badge>
              </p>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Status
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            >
              {userStatuses.map(status => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          {newStatus === 'inactive' && (
            <Alert type="warning">
              Deactivating this user will prevent them from accessing their account.
            </Alert>
          )}
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              onClick={() => setShowStatusModal(false)}
              variant="ghost"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmStatusUpdate}
              variant="primary"
            >
              Update Status
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default UsersManagement;