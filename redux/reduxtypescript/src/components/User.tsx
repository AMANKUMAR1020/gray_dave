import { useNavigate, useParams } from 'react-router-dom';
import { useDeleteUserMutation, useGetUserDetailsQuery } from '../app/createApiDummy';


export default function User() {
    const { id } = useParams<{ id?: string }>();
    const numericId = Number(id);

    const navigate = useNavigate();
    const {data: userDetails, isError, isLoading,} = useGetUserDetailsQuery(numericId!, {
        pollingInterval: 10000,
        refetchOnMountOrArgChange: true,
        skip: !numericId,
    });

    const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation()

    if (!id) return <p className="text-center mt-10 text-red-500">Invalid Pokémon name in URL.</p>;
    if (isLoading) return <p className="text-center mt-10">Loading...</p>;
    if (isError || !userDetails) return <p className="text-center mt-10 text-red-500">Error loading Pokémon details</p>;

    return (
        <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-purple-100 to-blue-200 p-4">
            <div className="bg-slate-400 shadow-2xl rounded-xl p-6 max-w-4xl w-full">
                <h1 className="text-4xl font-bold text-center capitalize text-indigo-700 mb-4">
                    {userDetails.id}
                </h1>
                <div className='border-1 border-slate-200 rounded h-auto w-auto'>
                    <button 
                    onClick={() => navigate(`/users/edit/${id}`)}
                    className='p-1 m-1 w-20 h-10 rounded bg-yellow-500 '>Edit</button>
                    <button onClick={()=>{deleteUser(numericId)}} disabled={isDeleting} className='p-1 m-1 w-20 h-10 rounded bg-red-500 '>Delete</button>

                </div>
                <div className="flex justify-around text-lg font-medium text-gray-700 mb-6">
                    <div>{userDetails.firstName}</div>
                    <div>{userDetails.maidenName}</div>
                    <div>{userDetails.lastName}</div>
                </div>

                <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">Address</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <li
                            className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-md transition-shadow duration-300 p-4 text-center"
                        >
                            <p className="text-purple-600 font-semibold">{userDetails.address.address}</p>
                            <p className="text-blue-700 hover:text-blue-500 transition-colors">{userDetails.address.city}</p>
                        </li>
                </ul>
            </div>
        </div>
    );
}
