import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type { Hotel, LocationOfHotels } from '../interfaces/Common';

// Types
interface LoginCredentials {
  email: string;
  password: string;
  otp ?: string;
}

interface HotelBooking {
  hotelId: string;
  guestName: string;
  checkInDate: string;
  checkOutDate: string;
  guestCount: number;
}

interface ApiResponse<T> {
  data: T;
  status: number;
}

const transformError = (error: FetchBaseQueryError): string => {
  if ('status' in error) {
    return `HTTP Error: ${error.status}`;
  }
  return error || 'Unknown error occurred';
};

export const touristApi = createApi({
  reducerPath: 'touristApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'http://localhost:3000/',
    credentials: 'include'
  }),
  tagTypes: ['Hotel', 'Package', 'Vehicle'],
  endpoints: (builder) => ({

    getLogin: builder.mutation<any, LoginCredentials>({
      query: ({ email, password }) => ({
        url: 'auth/login/',
        method: 'POST',
        body: { email, password }
      }),
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    getOtp: builder.mutation<any, string>({
      query: (email) => ({
        url: 'otp/',
        method: 'POST',
        body: { email }
      }),
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    getSignin: builder.mutation<any, LoginCredentials>({
      query: ({ email, password, otp}) => ({
        url: 'auth/signin/',
        method: 'POST',
        body: { email, password, otp }
      }),
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    getLogout: builder.mutation<void, void>({
      query: () => ({
        url: 'auth/logout',
        method: 'POST'
      }),
    }),

    // Hotel Queries
    getHotelsLocationList: builder.query<any[], void>({
      query: () => 'hotels',
      providesTags: (result) => [
        { type: 'Hotel', id: 'LIST' },
        ...(result?.map((hotel: any) => ({ type: 'Hotel' as const, id: hotel.id })) || [])
      ],
    }),

    UpdateHotelLocationById: builder.mutation<any[], LocationOfHotels>({
      query: (hotellocationbyid) => ({
        url: `hotels/${hotellocationbyid.id}`,
        method: 'UPDATE',
        body: hotellocationbyid
      }),

      invalidatesTags: (result, error, booking) => [
        { type: 'Hotel', id: 'LIST' },
        { type: 'Hotel', id: booking.id },
      ],
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    DeleteHotelLocationById: builder.mutation<any[], string>({
      query: (id) => ({
        url: `hotels/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, booking) => [
        { type: 'Hotel', id: 'LIST' },
      ],
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    getHotelLocationById: builder.query<any[], string>({
      query: (id) => `hotels/${id}`,
      providesTags: (result) => [
        { type: 'Hotel', id: 'LIST' },
        ...(result?.map((hotel: any) => ({ type: 'Hotel' as const, id: hotel.id })) || [])
      ],
    }),

    getHotelById: builder.query<any[], string>({
      query: (id) => `hotels/${id}`,
      providesTags: (result) => [
        { type: 'Hotel', id: 'LIST' },
        ...(result?.map((hotel: any) => ({ type: 'Hotel' as const, id: hotel.id })) || [])
      ],
    }),

    AddHotelById: builder.mutation<any, Hotel>({
      query: (bookingData) => ({
        url: 'hotels/book/',
        method: 'POST',
        body: bookingData
      }),
      invalidatesTags: (result, error, booking) => [
        { type: 'Hotel', id: 'LIST' },
        { type: 'Hotel', id: booking.id },
      ],
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    UpdateHotelById: builder.mutation<any, Hotel>({
      query: (bookingData) => ({
        url: 'hotels/book/',
        method: 'UPDATE',
        body: bookingData
      }),
      invalidatesTags: (result, error, booking) => [
        { type: 'Hotel', id: 'LIST' },
        { type: 'Hotel', id: booking.id },
      ],
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    DeleteHotelById: builder.mutation<any, string>({
      query: (id) => ({
        url: `hotels/book/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, booking) => [
        { type: 'Hotel', id: 'LIST' },
      ],
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),
    
    getHotels: builder.query<any[], void>({
    query: () => 'hotels/',
    providesTags: (result) => [
        { type: 'Hotel', id: 'LIST' },
        ...(result?.map((hotel: any) => ({ type: 'Hotel' as const, id: hotel.id })) || [])
    ],
    }),
    
    getHotelsSpecificPlace: builder.query<any, string>({
    query: (id) => `hotels/${id}/`,
    providesTags: (result, error, id) => [
        { type: 'Hotel', id },
        { type: 'Hotel', id: 'LIST' }
    ],
    }),

    bookHotel: builder.mutation<any, HotelBooking>({
      query: (bookingData) => ({
        url: 'hotels/book/',
        method: 'POST',
        body: bookingData
      }),
      invalidatesTags: (result, error, booking) => [
        { type: 'Hotel', id: 'LIST' },
        { type: 'Hotel', id: booking.hotelId },
      ],
      transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
    }),

    getPackage: builder.query<any[], void>({
      query: () => 'packages/',
      providesTags: ['Package'],
    }),

    getVehicle: builder.query<any[], void>({
      query: () => 'vehicles/',
      providesTags: ['Vehicle'],
    }),
  }),
})

// ✅ All hooks
export const {
  // Auth
  useGetLoginMutation,
  useGetSigninMutation,
  useGetLogoutMutation,
  useGetOtpMutation,
  
  // Hotels
  useGetHotelsLocationListQuery,
  useGetHotelLocationByIdQuery,
  useUpdateHotelLocationByIdMutation,
  useDeleteHotelLocationByIdMutation,

  useGetHotelsQuery,
  useGetHotelsSpecificPlaceQuery,
  useBookHotelMutation, // ✅ New mutation hook



  useGetHotelByIdQuery,
  useUpdateHotelByIdMutation,
  useDeleteHotelByIdMutation,
  useAddHotelByIdMutation,

  
  // Others
  useGetPackageQuery,
  useGetVehicleQuery,
} = touristApi

export default touristApi







/*
Frontend → API Gateway → Lambda → RDS for structured data (username, password, etc.).

Frontend → S3 (via pre-signed URL) for files.




// {
// 	"Version": "2012-10-17",
// 	"Statement": [
// 		{
// 			"Sid": "Statement1",
// 			"Effect": "Allow",
// 			"Action": [],
// 			"Resource": []
// 		}
// 	]
// }




// {
// 	"Version": "2012-10-17",
// 	"Statement": [
// 		{
// 			"Sid": "Statement1",
// 			"Effect": "Allow",
// 			"Action": [],
// 			"Resource": []
// 		}
// 	]
// }



// Use this code snippet in your app.
// If you need more information about configurations or implementing the sample code, visit the AWS docs:
// https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/getting-started.html

import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

const secret_name = "aman1020";

const client = new SecretsManagerClient({
  region: "eu-north-1",
});

let response;

try {
  response = await client.send(
    new GetSecretValueCommand({
      SecretId: secret_name,
      VersionStage: "AWSCURRENT", // VersionStage defaults to AWSCURRENT if unspecified
    })
  );
} catch (error) {
  // For a list of exceptions thrown, see
  // https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html
  throw error;
}

const secret = response.SecretString;

// Your code goes here








Secret key
Secret value
username
admin
password
aman1020
engine
mysql
host
database-1.crgu2scqe8vd.eu-north-1.rds.amazonaws.com
port
3306
dbInstanceIdentifier
database-1






// Use this code snippet in your app.
// If you need more information about configurations or implementing the sample code, visit the AWS docs:
// https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/getting-started.html

import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

const secret_name = "aman1020";

const client = new SecretsManagerClient({
  region: "eu-north-1",
});

let response;

try {
  response = await client.send(
    new GetSecretValueCommand({
      SecretId: secret_name,
      VersionStage: "AWSCURRENT", // VersionStage defaults to AWSCURRENT if unspecified
    })
  );
} catch (error) {
  // For a list of exceptions thrown, see
  // https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html
  throw error;
}

const secret = response.SecretString;

// Your code goes here











const mysql = require('mysql2/promise');

exports.handler = async (event) => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
  });

  const { username, password } = JSON.parse(event.body);

  // Hash password before storing
  const bcrypt = require('bcrypt');
  const hashedPassword = await bcrypt.hash(password, 10);

  await conn.execute(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, hashedPassword]
  );

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "User registered successfully" })
  };
};








const AWS = require('aws-sdk');
const s3 = new AWS.S3();

exports.handler = async (event) => {
  const body = JSON.parse(event.body);
  const { filename, filetype } = body;

  const params = {
    Bucket: process.env.BUCKET_NAME,
    Key: filename,
    Expires: 60, // URL valid for 60 seconds
    ContentType: filetype
  };

  const url = await s3.getSignedUrlPromise('putObject', params);

  return {
    statusCode: 200,
    body: JSON.stringify({ url })
  };
};





async function uploadFile(file) {
  // Step 1: Get pre-signed URL
  const res = await fetch("https://your-api-gateway-url/get-presigned-url", {
    method: "POST",
    body: JSON.stringify({ filename: file.name, filetype: file.type })
  });
  const { url } = await res.json();

  // Step 2: Upload file to S3
  await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file
  });

  alert("File uploaded successfully!");
}








*/















// import { createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
// import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

// // Types
// interface LoginCredentials {
//   email: string;
//   password: string;
// }

// interface ApiResponse<T> {
//   data: T;
//   status: number;
// }

// // ✅ CORRECTED transformErrorResponse
// const transformError = (error: FetchBaseQueryError): string => {
//   if ('status' in error) {
//     return `HTTP Error: ${error.status}`;
//   }
//   return error || 'Unknown error occurred';
// };

// export const touristApi = createApi({
//   reducerPath: 'touristApi',
//   baseQuery: fetchBaseQuery({ 
//     baseUrl: 'http://localhost:3000/',
//     credentials: 'include'
//   }),
//   tagTypes: ['Hotel', 'Package', 'Vehicle'],
//   endpoints: (builder) => ({
//     // ✅ Login Mutation (POST)
//     getLogin: builder.mutation<any, LoginCredentials>({
//       query: ({ email, password }) => ({
//         url: 'auth/login/',
//         method: 'POST',
//         body: { email, password }
//       }),
//       transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
//     }),

//     // ✅ Signin Mutation (POST)
//     getSignin: builder.mutation<any, LoginCredentials>({
//       query: ({ email, password }) => ({
//         url: 'auth/signin/',
//         method: 'POST',
//         body: { email, password }
//       }),
//       transformErrorResponse: (error: FetchBaseQueryError) => transformError(error),
//     }),

//     // ✅ Logout Mutation
//     getLogout: builder.mutation<void, void>({
//       query: () => ({
//         url: 'auth/logout',
//         method: 'POST'
//       }),
//     }),

//     // ✅ GET Queries
//     getHotels: builder.query<any[], void>({
//       query: () => 'hotels/',
//        providesTags: (result) => [
//         { type: 'Hotel', id: 'LIST' },
//         ...result?.map(({ id }) => ({ type: 'Hotel' as const, id }) || [])
//       ],
//     }),

//     getPackage: builder.query<any[], void>({
//       query: () => 'packages/',
//       providesTags: ['Package'],
//     }),

//     getVehicle: builder.query<any[], void>({
//       query: () => 'vehicles/',
//       providesTags: ['Vehicle'],
//     }),

//     getHotelsSpecificPlace: builder.query<any, string>({
//       query: (id) => `hotels/${id}/`,
//       providesTags: (result, error, id) => [{ type: 'Hotel', id }],
//     }),
//   }),
// })

// // ✅ All hooks exported
// export const {
//   useGetLoginMutation,
//   useGetSigninMutation,
//   useGetLogoutMutation,
//   useGetHotelsQuery,
//   useGetPackageQuery,
//   useGetVehicleQuery,
//   useGetHotelsSpecificPlaceQuery,
// } = touristApi

// export default touristApi
