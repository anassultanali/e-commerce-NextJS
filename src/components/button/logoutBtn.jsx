"use client";

export default function LogoutBtn() {
    return(
        <button
        className="cursor-pointer bg-red-500 p-1 font-bold rounded  "
        onClick={() => console.log("logout")}
        >
            Logout
        </button>
    )
}