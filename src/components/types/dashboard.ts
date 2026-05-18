
export interface DashboardData{
    total_singles:number;
    active_matches:number;
    success_rate:number;
    Activity:Activity[];
}
export interface Activity{
    type: string;
    id:number;
    user_id:number;
    action:string;
    activityTime:string;
    name:string;
}