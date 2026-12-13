// import { createApi, fetchBaseQuerry } from '@reduxjs/toolkit/query/react'

// export const apiSlice = createApi({
//     reducerPath:'api',
//     baseQuery:fetchBaseQuerry({baseUrl: 'http://localhost:3500'}),
//     endpoints: (builder) => ({
//         getTodos: builder.query({
//             query:() =>'/todos',
//         })
//     })
// })

// export const {
//     useGetTodoQuery
// } = apiSlice





import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const apiSlice = createApi({
    reducerPath:'api',
    baseQuery:fetchBaseQuery({baseUrl: 'https://jsonplaceholder.typicode.com'}),
    endpoints: (builder) => ({
        getTodos: builder.query({
            query:() =>'/todos',
        })
    })
})

export const {
    useGetTodoQuery
} = apiSlice