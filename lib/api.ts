/** Integration contracts for the future Express / MongoDB backend.
 * Do not enable production auth with client-side demo state. Server must verify
 * httpOnly cookie sessions, ownership, booking conflicts, and all mutations.
 */
import type { Studio, Booking } from './types';
const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
async function request<T>(path:string, init:RequestInit = {}):Promise<T> {
 const response=await fetch(`${BASE}${path}`,{credentials:'include',...init,headers:{'Content-Type':'application/json',...init.headers}});
 const payload=await response.json().catch(()=>({}));
 if(!response.ok) throw new Error(payload.message || `Request failed (${response.status})`);
 return payload as T;
}
export const api = {
 studios:()=>request<Studio[]>('/studios'), featured:()=>request<Studio[]>('/studios?limit=6'), studio:(id:string)=>request<Studio>(`/studios/${encodeURIComponent(id)}`),
 createStudio:(data:Omit<Studio,'id'|'rating'|'reviews'>)=>request<Studio>('/studios',{method:'POST',body:JSON.stringify(data)}),
 updateStudio:(id:string,data:Partial<Studio>)=>request<Studio>(`/studios/${encodeURIComponent(id)}`,{method:'PATCH',body:JSON.stringify(data)}),
 deleteStudio:(id:string)=>request<{success:boolean}>(`/studios/${encodeURIComponent(id)}`,{method:'DELETE'}),
 bookings:()=>request<Booking[]>('/bookings'), createBooking:(data:Omit<Booking,'id'|'status'|'createdAt'>)=>request<Booking>('/bookings',{method:'POST',body:JSON.stringify(data)}),
 cancelBooking:(id:string)=>request<Booking>(`/bookings/${encodeURIComponent(id)}/cancel`,{method:'PATCH'}),
};
