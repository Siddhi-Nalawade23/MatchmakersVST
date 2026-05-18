export const fetchDashboardData=async()=>{
    const response=await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/dashboard`,
    )
    if (response!.ok){
        throw new Error("Fail to fetch dashboard Data")
    }
return response.json();
}
