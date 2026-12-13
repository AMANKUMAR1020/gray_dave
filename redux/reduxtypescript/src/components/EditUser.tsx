import { redirect, useNavigate, useParams } from 'react-router-dom';
import { useGetUserDetailsQuery, useUpdateUserMutation } from '../app/createApiDummy';
import { useState, useEffect, FormEvent } from 'react';
import { User } from '../app/createApiDummy';

export default function EditUser() {
  const { id } = useParams<{ id?: string }>();
  const numericId = Number(id);

  const redirect = useNavigate();

  const { data: userDetails, isLoading, isError } = useGetUserDetailsQuery(numericId, {
  pollingInterval: 10000,
});


  const [form, setForm] = useState<Partial<User>>({});
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

  // Set initial form data once userDetails is fetched
  useEffect(() => {
    if (userDetails) {
      setForm({
        firstName: userDetails.firstName,
        maidenName: userDetails.maidenName,
        lastName: userDetails.lastName,
      });
    }
  }, [userDetails]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (id && form) {
      updateUser({ id: Number(id), ...form }).unwrap();
      redirect('/users')
    }
  }

  if (!id) return <p className="text-center mt-10 text-red-500">Invalid user ID in URL.</p>;
  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError || !userDetails) return <p className="text-center mt-10 text-red-500">Error loading user details.</p>;

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-purple-100 to-blue-200 p-4">
      <div className="bg-slate-400 shadow-2xl rounded-xl p-6 max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-center capitalize text-indigo-700 mb-4">
          Edit User #{userDetails.id}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-lg font-medium text-gray-700 mb-6">
          <input
            name="firstName"
            placeholder="First Name"
            value={form.firstName || ''}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            name="maidenName"
            placeholder="Maiden Name"
            value={form.maidenName || ''}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName || ''}
            onChange={handleChange}
            className="p-2 rounded border"
          />

          <button
            type="submit"
            disabled={isUpdating}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded mt-2"
          >
            {isUpdating ? "Updating..." : "Save Changes"}
          </button>
        </form>

        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">Address</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <li className="bg-white border border-gray-200 rounded-lg shadow p-4 text-center">
            <p className="text-purple-600 font-semibold">{userDetails.address.address}</p>
            <p className="text-blue-700 hover:text-blue-500">{userDetails.address.city}</p>
          </li>
        </ul>
      </div>
    </div>
  );
}


/*
import { redirect, useNavigate, useParams } from 'react-router-dom';
import { useGetUserDetailsQuery, useUpdateUserMutation } from '../app/createApiDummy';
import { useState, useEffect, FormEvent } from 'react';
import { User } from '../app/createApiDummy';

export default function EditUser({data}:{data:User}) {
  const { id } = useParams<{ id?: string }>();
  const redirect = useNavigate();

  const [form, setForm] = useState<Partial<User>>({});
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

  // Set initial form data once userDetails is fetched
  useEffect(() => {
    if (data) {
      setForm({
        firstName: data.firstName,
        maidenName: data.maidenName,
        lastName: data.lastName,
      });
    }
  }, [data]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (id && form) {
      updateUser({ id: Number(id), ...form });
      alert("User updated!");
      redirect('/users')
    }
  }

  if (!id) return <p className="text-center mt-10 text-red-500">Invalid user ID in URL.</p>;
  if (isUpdating) return <p className="text-center mt-10">Loading...</p>;
  if (!data) return <p className="text-center mt-10 text-red-500">Error loading user details.</p>;

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-purple-100 to-blue-200 p-4">
      <div className="bg-slate-400 shadow-2xl rounded-xl p-6 max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-center capitalize text-indigo-700 mb-4">
          Edit User #{id}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-lg font-medium text-gray-700 mb-6">
          <input
            name="firstName"
            placeholder="First Name"
            value={form.firstName || ''}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            name="maidenName"
            placeholder="Maiden Name"
            value={form.maidenName || ''}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName || ''}
            onChange={handleChange}
            className="p-2 rounded border"
          />

          <button
            type="submit"
            disabled={isUpdating}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded mt-2"
          >
            {isUpdating ? "Updating..." : "Save Changes"}
          </button>
        </form>

        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">Address</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <li className="bg-white border border-gray-200 rounded-lg shadow p-4 text-center">
            <p className="text-purple-600 font-semibold">{data.address.address}</p>
            <p className="text-blue-700 hover:text-blue-500">{data.address.city}</p>
          </li>
        </ul>
      </div>
    </div>
  );
}

*/