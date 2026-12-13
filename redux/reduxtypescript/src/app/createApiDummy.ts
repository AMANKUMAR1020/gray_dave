import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// export interface Users {
//   users: User[];
// }

// export interface User {
//   id: number;
//   firstName: string;
//   lastName: string;
//   maidenName: string;
//   age: number;
//   gender: "female" | "male";
//   email: string;
//   phone: string;
//   username: string;
//   password: string;
//   birthDate: string;
//   image: string;
//   bloodGroup: "O-" | "O+" | "A-" | "A+" | "B-" | "B+" | "AB-" | "AB+";
//   height: number;
//   weight: number;
// }

// src/types.ts
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  address: {
    address: string;
    city: string;
  };
}

export interface Users {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}


export const userApiDummy = createApi({
  reducerPath: 'userApiDummy',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/users' }),
  tagTypes: ['Users'],  
  endpoints: (build) => ({
    getUserAllUsers: build.query<Users, void>({
        query: () => `/`,
        providesTags: (result) =>
            result
            ? [
                ...result.users.map((user) => ({ type: 'Users' as const, id: user.id })),
                { type: 'Users', id: 'LIST' },
                ]
            : [{ type: 'Users', id: 'LIST' }],
    }),
    
    getUserDetails: build.query<User, number>({
    query: (id) => `/${id}`,
    providesTags: (result, error, id) => [{ type: 'Users', id }],
    }),

    getPaginatedUsers: build.query<Users, { skip: number; limit: number }>({
      query: ({ skip, limit }) => `/?skip=${skip}&limit=${limit}`,
    }),

    addUser: build.mutation<User, Partial<User>>({
      query(body) {
        return {
          url: `add`,
          method: 'POST',
          body,
        }
      },
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),
    updateUser: build.mutation<User, Partial<User>>({
      query(data) {
        const { id, ...body } = data
        return {
          url: `/${id}`,
          method: 'PUT',
          body,
        }
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }],
      // invalidationBehavior: 'immediate',
      // refetchOnMountOrArgChange: true,
    }),
    deleteUser: build.mutation<{ success: boolean; id: number }, number>({
      query(id) {
        return {
          url: `/${id}`,
          method: 'DELETE',
        }
      },
      invalidatesTags: (result, error, id) => [{ type: 'Users', id }],
    }),
  }),
})

export const {
  useGetUserAllUsersQuery,
  useGetUserDetailsQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  usePrefetch,
} = userApiDummy;