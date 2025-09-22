import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query/react"
import { Activity } from "@/components/activity"
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { logoutUser } from "../features/auth/authSlice"




const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_SERVER_URL,
    credentials: 'include',
})


const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api , extraOptions) => {
    let result = await baseQuery(args, api, extraOptions)

    if(result?.error && result?.error?.status === 401) {
        console.log("sending for refresh token...")
        const refreshResult = await baseQuery('/users/auth/refresh/', api, extraOptions)

        if(refreshResult?.data) {
            console.log("refresh successful. retrying original query...")
            result = await baseQuery(args, api, extraOptions)
        } else {
            console.log("refresh failed. logging out...")
            api.dispatch(logoutUser())
        }
    }

    return result
}

export const apiSlice = createApi({
    baseQuery: baseQueryWithReauth,
    tagTypes: ["Journal", "Activity"],
    endpoints: (builder) => ({
        getUserActivity: builder.query<Activity[], void>({
            query: () => "users/user-activities/",
            providesTags: ['Activity'],
        }),
    }),
})

export const { useGetUserActivityQuery } = apiSlice