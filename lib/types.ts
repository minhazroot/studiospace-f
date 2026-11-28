export type Category = 'Photo Studio' | 'Film Stage' | 'Podcast Lounge' | 'Music Suite' | 'Workshop';
export type Studio = { id:string; title:string; category:Category; rate:number; deposit:number; capacity:number; location:string; image:string; gallery:string[]; amenities:string[]; overview:string; ownerName:string; ownerEmail:string; rating:number; reviews:number; featured?:boolean; };
export type Booking = {id:string; studioId:string; userEmail:string; date:string; start:string; end:string; amount:number; status:'Pending'|'Confirmed'|'Completed'|'Cancelled'; createdAt:string};
export type User = {name:string;email:string;photo?:string};
export const categories: Category[] = ['Photo Studio','Film Stage','Podcast Lounge','Music Suite','Workshop'];
export const amenityOptions = ['Natural light','Lighting kit','Backdrops','Wi-Fi','Air conditioning','Parking','Soundproofing','Green screen','Changing room','Props','Audio equipment','Kitchenette'];


